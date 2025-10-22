import type { Client } from "@modelcontextprotocol/sdk/client";
import type { MCPToolArgs, MCPToolNames, MCPToolResults } from "./types";


export async function callMCPTool<T>(
  client: Client,
  toolName: T,
  args: MCPToolArgs[T]
): Promise<MCPToolResults[T]> {
  try {
    const result = await client.callTool({
      name: toolName,
      arguments: args,
    });

    if (!result.content || !Array.isArray(result.content) || !result.content[0]) {
      throw new Error(`Invalid response format from ${toolName}`);
    }

    return result.content[0] as MCPToolResults[T];
  } catch (error) {
    throw new Error(`Failed to call ${toolName}: ${(error as Error).message}`);
  }
}
