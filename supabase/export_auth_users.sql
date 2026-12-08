-- =====================================================================
-- Step 2 of the move. Run in the OLD project's SQL editor.
-- It returns ONE cell of SQL: copy that cell and run it in the NEW project's
-- SQL editor. Accounts keep their ids and password hashes, so everyone logs in
-- with the same email + password (they just sign in again once).
--
-- The output contains password hashes: paste it straight into the new
-- project, don't save it anywhere else.
-- =====================================================================
select
  (select string_agg(format(
     'insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at, '
     || 'raw_app_meta_data, raw_user_meta_data, created_at, updated_at, '
     || 'confirmation_token, recovery_token, email_change_token_new, email_change) '
     || 'values (%L, %L, %L, %L, %L, %L, %L, %L, %L, %L, %L, '''', '''', '''', '''') on conflict (id) do nothing;',
     instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
     raw_app_meta_data, raw_user_meta_data, created_at, updated_at), E'\n')
   from auth.users)
  || E'\n' ||
  (select string_agg(format(
     'insert into auth.identities (id, provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at) '
     || 'values (%L, %L, %L, %L, %L, %L, %L, %L) on conflict do nothing;',
     id, provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at), E'\n')
   from auth.identities) as paste_this_into_the_new_project;
