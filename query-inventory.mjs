import { quickbooksClient } from './dist/clients/quickbooks-client.js';

async function getInventoryItems() {
  try {
    await quickbooksClient.authenticate();
    
    // Query for all items (inventory and non-inventory)
    const query = "SELECT * FROM Item";
    const items = await quickbooksClient.executeQuery(query);
    
    console.log(JSON.stringify(items, null, 2));
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
}

getInventoryItems();
