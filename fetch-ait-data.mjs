import { getQuickbooksCompanyInfo } from './dist/handlers/get-quickbooks-company-info.handler.js';
import { getQuickbooksProfitAndLoss } from './dist/handlers/get-quickbooks-profit-and-loss.handler.js';
import { getQuickbooksCashFlow } from './dist/handlers/get-quickbooks-cash-flow.handler.js';
import { getQuickbooksBalanceSheet } from './dist/handlers/get-quickbooks-balance-sheet.handler.js';
import { getQuickbooksTrialBalance } from './dist/handlers/get-quickbooks-trial-balance.handler.js';
import { getQuickbooksVendorExpenses } from './dist/handlers/get-quickbooks-vendor-expenses.handler.js';
import { getQuickbooksCustomerSales } from './dist/handlers/get-quickbooks-customer-sales.handler.js';
import fs from 'fs';
import path from 'path';

const OUTPUT_DIR = '/home/azureuser/project/ait';

async function fetchAll() {
  console.log('Fetching QuickBooks data for AIT...\n');

  const results = {};
  const errors = {};

  // Company Info
  console.log('1. Fetching company info...');
  const companyRes = await getQuickbooksCompanyInfo();
  if (companyRes.isError) { errors.companyInfo = companyRes.error; console.error('   ERROR:', companyRes.error); }
  else { results.companyInfo = companyRes.result; console.log('   OK'); }

  // Profit & Loss (current year)
  console.log('2. Fetching Profit & Loss...');
  const plRes = await getQuickbooksProfitAndLoss({ start_date: '2024-01-01', end_date: '2025-12-31' });
  if (plRes.isError) { errors.profitAndLoss = plRes.error; console.error('   ERROR:', plRes.error); }
  else { results.profitAndLoss = plRes.result; console.log('   OK'); }

  // Cash Flow
  console.log('3. Fetching Cash Flow...');
  const cfRes = await getQuickbooksCashFlow({ start_date: '2024-01-01', end_date: '2025-12-31' });
  if (cfRes.isError) { errors.cashFlow = cfRes.error; console.error('   ERROR:', cfRes.error); }
  else { results.cashFlow = cfRes.result; console.log('   OK'); }

  // Balance Sheet
  console.log('4. Fetching Balance Sheet...');
  const bsRes = await getQuickbooksBalanceSheet({ as_of_date: '2025-12-31' });
  if (bsRes.isError) { errors.balanceSheet = bsRes.error; console.error('   ERROR:', bsRes.error); }
  else { results.balanceSheet = bsRes.result; console.log('   OK'); }

  // Trial Balance
  console.log('5. Fetching Trial Balance...');
  const tbRes = await getQuickbooksTrialBalance({ start_date: '2024-01-01', end_date: '2025-12-31' });
  if (tbRes.isError) { errors.trialBalance = tbRes.error; console.error('   ERROR:', tbRes.error); }
  else { results.trialBalance = tbRes.result; console.log('   OK'); }

  // Vendor Expenses
  console.log('6. Fetching Vendor Expenses...');
  const veRes = await getQuickbooksVendorExpenses({ start_date: '2024-01-01', end_date: '2025-12-31' });
  if (veRes.isError) { errors.vendorExpenses = veRes.error; console.error('   ERROR:', veRes.error); }
  else { results.vendorExpenses = veRes.result; console.log('   OK'); }

  // Customer Sales
  console.log('7. Fetching Customer Sales...');
  const csRes = await getQuickbooksCustomerSales({ start_date: '2024-01-01', end_date: '2025-12-31' });
  if (csRes.isError) { errors.customerSales = csRes.error; console.error('   ERROR:', csRes.error); }
  else { results.customerSales = csRes.result; console.log('   OK'); }

  // Save each result as its own JSON file
  for (const [key, data] of Object.entries(results)) {
    const filePath = path.join(OUTPUT_DIR, `${key}.json`);
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
    console.log(`\nSaved: ${filePath}`);
  }

  // Save errors summary if any
  if (Object.keys(errors).length > 0) {
    const errPath = path.join(OUTPUT_DIR, 'fetch-errors.json');
    fs.writeFileSync(errPath, JSON.stringify(errors, null, 2));
    console.log(`\nErrors saved: ${errPath}`);
  }

  console.log('\nDone! Results saved to /home/azureuser/project/ait/');
}

fetchAll().catch(console.error);
