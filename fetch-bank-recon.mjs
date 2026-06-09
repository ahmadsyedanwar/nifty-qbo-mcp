import { getQuickbooksCompanyInfo } from './dist/handlers/get-quickbooks-company-info.handler.js';
import { searchQuickbooksAccounts } from './dist/handlers/search-quickbooks-accounts.handler.js';
import { getQuickbooksGeneralLedger } from './dist/handlers/get-quickbooks-general-ledger.handler.js';
import { searchQuickbooksDeposits } from './dist/handlers/search-quickbooks-deposits.handler.js';
import { searchQuickbooksPurchases } from './dist/handlers/search-quickbooks-purchases.handler.js';
import { searchQuickbooksJournalEntries } from './dist/handlers/search-quickbooks-journal-entries.handler.js';
import { searchQuickbooksTransfers } from './dist/handlers/search-quickbooks-transfers.handler.js';
import fs from 'fs';
import path from 'path';

const OUTPUT_DIR = '/home/azureuser/project/ait';
const START = '2025-07-01';
const END   = '2026-04-18';

async function run() {
  const results = {};
  const errors  = {};

  const save = (key, data) => {
    results[key] = data;
    const fp = path.join(OUTPUT_DIR, `qbo_${key}.json`);
    fs.writeFileSync(fp, JSON.stringify(data, null, 2));
    console.log(`  saved → ${fp}`);
  };

  console.log('1. Company info...');
  const ci = await getQuickbooksCompanyInfo();
  if (ci.isError) errors.companyInfo = ci.error;
  else save('companyInfo', ci.result);

  console.log('2. Chart of Accounts (bank/credit accounts)...');
  const accts = await searchQuickbooksAccounts({ account_type: 'Bank' });
  if (accts.isError) errors.accounts = accts.error;
  else save('accounts', accts.result);

  console.log('3. General Ledger (full period)...');
  const gl = await getQuickbooksGeneralLedger({ start_date: START, end_date: END });
  if (gl.isError) errors.generalLedger = gl.error;
  else save('generalLedger', gl.result);

  console.log('4. Deposits...');
  const dep = await searchQuickbooksDeposits({ start_date: START, end_date: END });
  if (dep.isError) errors.deposits = dep.error;
  else save('deposits', dep.result);

  console.log('5. Purchases (expenses/withdrawals)...');
  const pur = await searchQuickbooksPurchases({ start_date: START, end_date: END });
  if (pur.isError) errors.purchases = pur.error;
  else save('purchases', pur.result);

  console.log('6. Journal Entries...');
  const je = await searchQuickbooksJournalEntries({ start_date: START, end_date: END });
  if (je.isError) errors.journalEntries = je.error;
  else save('journalEntries', je.result);

  console.log('7. Transfers...');
  const tr = await searchQuickbooksTransfers({ start_date: START, end_date: END });
  if (tr.isError) errors.transfers = tr.error;
  else save('transfers', tr.result);

  if (Object.keys(errors).length > 0) {
    const ep = path.join(OUTPUT_DIR, 'qbo_fetch_errors.json');
    fs.writeFileSync(ep, JSON.stringify(errors, null, 2));
    console.log(`\nErrors: ${ep}`);
    console.log(JSON.stringify(errors, null, 2));
  }

  console.log('\nDone.');
}

run().catch(console.error);
