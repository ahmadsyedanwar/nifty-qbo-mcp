import { executeQuickbooksBatch } from "../handlers/execute-quickbooks-batch.handler.js";
import { ToolDefinition } from "../types/tool-definition.js";
import { z } from "zod";

const toolName = "execute_batch";
const toolDescription = "Execute a batch operation in QuickBooks Online. This enables bulk creates, updates, deletes, and queries. Max 30 items per request.";

const toolSchema = z.object({
  items: z.array(z.record(z.any())).max(30).describe(`An array of batch items (e.g. [{"bId": "1", "operation": "update", "JournalEntry": {...}}]). Max 30.`),
});

const toolHandler = async ({ params }: any) => {
  const response = await executeQuickbooksBatch(params.items);

  if (response.isError) {
    return { content: [{ type: "text" as const, text: `Error executing batch: ${response.error}` }] };
  }

  return {
    content: [
      { type: "text" as const, text: `Batch executed successfully:` },
      { type: "text" as const, text: JSON.stringify(response.result, null, 2) },
    ],
  };
};

export const ExecuteBatchTool: ToolDefinition<typeof toolSchema> = {
  name: toolName,
  description: toolDescription,
  schema: toolSchema,
  handler: toolHandler,
};
