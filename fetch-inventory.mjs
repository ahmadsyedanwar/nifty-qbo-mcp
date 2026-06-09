import { searchQuickbooksItems } from './dist/handlers/search-quickbooks-items.handler.js';
import fs from 'fs';

async function getInventory() {
  console.log('Fetching inventory items from QuickBooks Online...\n');
  
  try {
    // Search for all items (no criteria filter = all items)
    const result = await searchQuickbooksItems({});
    
    if (result.isError) {
      console.error('Error:', result.error);
      process.exit(1);
    }
    
    const items = result.result || [];
    console.log(`✓ Total items found: ${items.length}`);
    
    // Filter inventory items
    const inventory = items.filter(item => item.Type === 'Inventory');
    const nonInventory = items.filter(item => item.Type !== 'Inventory');
    
    console.log(`✓ Inventory items: ${inventory.length}`);
    console.log(`✓ Non-inventory items: ${nonInventory.length}`);
    
    // Output inventory items with details
    console.log('\n=== INVENTORY ITEMS ===\n');
    inventory.forEach((item, idx) => {
      console.log(`${idx + 1}. ${item.Name}`);
      console.log(`   ID: ${item.Id}`);
      console.log(`   Type: ${item.Type}`);
      console.log(`   Description: ${item.Description || 'N/A'}`);
      console.log(`   SKU: ${item.Sku || 'N/A'}`);
      console.log(`   Qty on Hand: ${item.QtyOnHand || 0}`);
      console.log(`   Reorder Level: ${item.ReorderLevel || 0}`);
      console.log(`   Class Ref: ${item.ClassRef?.name || 'N/A'}`);
      console.log(`   Parent: ${item.ParentRef?.name || 'N/A'}`);
      console.log(`   Active: ${item.Active}`);
      console.log();
    });
    
    // Save to JSON for later processing
    console.log('\n=== SAVING DATA ===\n');
    const data = {
      timestamp: new Date().toISOString(),
      totalItems: items.length,
      inventoryCount: inventory.length,
      nonInventoryCount: nonInventory.length,
      inventory: inventory,
      nonInventory: nonInventory
    };
    
    fs.writeFileSync('/home/azureuser/project/ait/qbo_inventory_export.json', 
                     JSON.stringify(data, null, 2));
    console.log('✓ Saved to qbo_inventory_export.json');
    
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

getInventory();
