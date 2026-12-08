// One-time copy of the tables this site uses, old Supabase project → new one.
// Run AFTER supabase/new_project.sql (and ideally export_auth_users.sql) in the new project:
//
//   node --env-file=.env.local scripts/copy-supabase.mjs
//
// Old project = NEXT_PUBLIC_SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY (.env.local today).
// New project = NEW_SUPABASE_URL + NEW_SUPABASE_SECRET_KEY (set only for this run).
// Upserts, so re-running is safe. Images stay in the old project's storage for now.

const OLD = { url: process.env.NEXT_PUBLIC_SUPABASE_URL, key: process.env.SUPABASE_SERVICE_ROLE_KEY };
const NEW = { url: process.env.NEW_SUPABASE_URL, key: process.env.NEW_SUPABASE_SECRET_KEY };
if (!OLD.url || !OLD.key || !NEW.url || !NEW.key) {
  console.error("Need NEXT_PUBLIC_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, NEW_SUPABASE_URL, NEW_SUPABASE_SECRET_KEY");
  process.exit(1);
}
if (OLD.url === NEW.url) {
  console.error("Old and new URL are the same project — refusing.");
  process.exit(1);
}

const headers = (p) => ({
  apikey: p.key,
  ...(p.key.startsWith("eyJ") ? { Authorization: `Bearer ${p.key}` } : {}),
  "Content-Type": "application/json",
});

// [table, columns, conflict key] in foreign-key order.
const TABLES = [
  ["profiles", "id,username,display_name,avatar_url,is_founder,created_at", "id"],
  ["posts", "id,slug,title,excerpt,category,tags,words,featured,body,status,published_at,seo_title,og_title,og_description,created_at,updated_at", "id"],
  ["community_posts", "id,public_id,user_id,parent_id,reblog_of,type,body,images,youtube_id,poll,meta,tags,up_count,reply_count,reblog_count,hidden,audience,publish_at,deleted_at,created_at", "id"],
  ["community_votes", "post_id,user_id,value", "post_id,user_id"],
  ["game_results", "id,user_id,game,puzzle_number,puzzle_date,status,guesses,guess_data,time_ms,completed_at,updated_at,source", "id"],
  ["streaks", "user_id,game,current_streak,max_streak,last_solved_puzzle,total_played,total_won", "user_id,game"],
];

async function readAll(table, cols) {
  const rows = [];
  for (let from = 0; ; from += 1000) {
    const res = await fetch(`${OLD.url}/rest/v1/${table}?select=${cols}`, {
      headers: { ...headers(OLD), Range: `${from}-${from + 999}` },
    });
    if (!res.ok) throw new Error(`read ${table}: ${res.status} ${await res.text()}`);
    const page = await res.json();
    rows.push(...page);
    if (page.length < 1000) return rows;
  }
}

async function upsert(table, conflict, rows) {
  for (let i = 0; i < rows.length; i += 500) {
    const res = await fetch(`${NEW.url}/rest/v1/${table}?on_conflict=${conflict}`, {
      method: "POST",
      headers: { ...headers(NEW), Prefer: "resolution=merge-duplicates,return=minimal" },
      body: JSON.stringify(rows.slice(i, i + 500)),
    });
    if (!res.ok) throw new Error(`write ${table}: ${res.status} ${await res.text()}`);
  }
}

const copied = {};
for (const [table, cols, conflict] of TABLES) {
  const rows = await readAll(table, cols);
  await upsert(table, conflict, rows);
  copied[table] = rows;
  console.log(`${table}: ${rows.length}`);
}
// Inserting likes fired the new project's count trigger on top of the copied
// up_count, so write the original counts back.
await upsert("community_posts", "id", copied.community_posts);
console.log("like counts restored. Done.");
