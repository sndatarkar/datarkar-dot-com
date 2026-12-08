// Diya lamp color follows the IST clock: warm golden-orange from 7 PM to 7 AM,
// cool electric blue from 7 AM to 7 PM. IST = UTC+5:30.
// Shared by <TorchOverlay> (flame/aura palette) and <SiteHeader> (beacon tint).
export function warmNow(now = new Date()) {
  const istMinutes = (now.getUTCHours() * 60 + now.getUTCMinutes() + 330) % 1440;
  const hour = istMinutes / 60;
  return hour >= 19 || hour < 7;
}

// Beacon-icon tints aligned to brand palette (#FFCC1C warm / #269CEF cool)
export const WARM_TINT = "#FFCC1C";
export const COOL_TINT = "#269CEF";
