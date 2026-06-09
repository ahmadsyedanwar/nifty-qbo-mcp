import { deleteQuickbooksAccount } from "../handlers/delete-quickbooks-account.handler.js";
import { ToolDefinition } from "../types/tool-definition.js";
import { z } from "zod";

const toolName = "delete_account";
const toolDescription = "Delete (make inactive) an account in QuickBooks Online.";

const toolSchema = z.object({
  id: z.string().min(1).describe("The QuickBooks Account ID"),
});

const toolHandler = async ({ params }: any) => {
  const response = await deleteQuickbooksAccount(params.id);

  if (response.isError) {
    return { content: [{ type: "text" as const, text: `Error deleting account: ${response.error}` }] };
  }

  return {
    content: [
      { type: "text" as const, text: `Account deleted (made inactive):` },
      { type: "text" as const, text: JSON.stringify(response.result, null, 2) },
    ],
  };
};

export const DeleteAccountTool: ToolDefinition<typeof toolSchema> = {
  name: toolName,
  description: toolDescription,
  schema: toolSchema,
  handler: toolHandler,
};
