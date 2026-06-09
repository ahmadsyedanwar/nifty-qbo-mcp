import { getQuickbooksTrialBalance } from './dist/handlers/get-quickbooks-trial-balance.handler.js';

const res = await getQuickbooksTrialBalance({ start_date: '2024-07-01', end_date: '2025-06-30' });
if (res.isError) {
  console.error('ERROR', res.error);
  process.exit(1);
}
console.log(JSON.stringify(res.result, null, 2));
