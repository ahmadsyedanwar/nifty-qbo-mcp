import { quickbooksClient } from "../clients/quickbooks-client.js";
import { ToolResponse } from "../types/tool-response.js";
import { formatError } from "../helpers/format-error.js";

/**
 * Execute a batch operation in QuickBooks Online
 */
export async function executeQuickbooksBatch(items: any[]): Promise<ToolResponse<any>> {
  try {
    await quickbooksClient.authenticate();
    const quickbooks = quickbooksClient.getQuickbooks();

    return new Promise((resolve) => {
      (quickbooks as any).batch(items, (err: any, resp: any) => {
        if (err) {
          resolve({ result: null, isError: true, error: formatError(err) });
        } else {
          // resp contains BatchItemResponse array
          // we return the entire response object
          resolve({ result: resp, isError: false, error: null });
        }
      });
    });
  } catch (error) {
    return { result: null, isError: true, error: formatError(error) };
  }
}
