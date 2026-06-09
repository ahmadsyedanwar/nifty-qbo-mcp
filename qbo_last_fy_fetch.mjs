import { getQuickbooksTrialBalance } from './dist/handlers/get-quickbooks-trial-balance.handler.js';
import fs from 'fs';
const out='/tmp/qbo_last_fy_tb.json';
const res = await getQuickbooksTrialBalance({ start_date: '2024-07-01', end_date: '2025-06-30' });
if (res.isError) {
  console.error(res.error);
  process.exit(1);
}
fs.writeFileSync(out, JSON.stringify(res.result, null, 2));
console.log(out);
process.exit(0);
