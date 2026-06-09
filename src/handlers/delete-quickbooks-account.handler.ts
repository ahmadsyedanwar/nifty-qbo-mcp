import { quickbooksClient } from "../clients/quickbooks-client.js";
import { ToolResponse } from "../types/tool-response.js";
import { formatError } from "../helpers/format-error.js";

/**
 * Delete (make inactive) an account in QuickBooks Online
 */
export async function deleteQuickbooksAccount(idOrEntity: any): Promise<ToolResponse<any>> {
  try {
    await quickbooksClient.authenticate();
    const quickbooks = quickbooksClient.getQuickbooks();

    return new Promise((resolve) => {
      // Helper to fetch entity when only ID supplied
      const getEntity = (cb: (account: any) => void) => {
        if (typeof idOrEntity === "object" && idOrEntity?.Id) {
          cb(idOrEntity);
        } else {
          (quickbooks as any).getAccount(idOrEntity, (e: any, account: any) => cb(account));
        }
      };

      getEntity((accountEntity) => {
        if (!accountEntity || !accountEntity.Id) {
          resolve({
            result: null,
            isError: true,
            error: formatError("Unable to retrieve account for inactive update"),
          });
          return;
        }

        // Mark account as inactive
        const inactiveEntity = {
          Id: accountEntity.Id,
          SyncToken: accountEntity.SyncToken,
          Active: false,
          sparse: true,
        };

        (quickbooks as any).updateAccount(inactiveEntity, (err: any, resp: any) => {
          if (err) {
            resolve({ result: null, isError: true, error: formatError(err) });
          } else {
            resolve({ result: resp, isError: false, error: null });
          }
        });
      });
    });
  } catch (error) {
    return { result: null, isError: true, error: formatError(error) };
  }
}
