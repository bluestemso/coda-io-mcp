#!/usr/bin/env node

/**
 * Coda MCP Server
 * Provides full access to the Coda API v1 via Model Context Protocol
 */

import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from '@modelcontextprotocol/sdk/types.js';
import { CodaClient } from './coda-client.js';
import { allTools } from './tools/index.js';

// Validate API key on startup
const apiKey = process.env.CODA_API_KEY;
if (!apiKey) {
  console.error('Error: CODA_API_KEY environment variable is required');
  process.exit(1);
}

// Initialize Coda client
const codaClient = new CodaClient(apiKey);

// Create MCP server
const server = new Server(
  {
    name: 'coda-io-mcp',
    version: '1.0.0',
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

// Handle list tools request
server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: Object.entries(allTools).map(([name, tool]) => {
      const shape = tool.inputSchema.shape as Record<string, any>;
      return {
        name,
        description: tool.description,
        inputSchema: {
          type: 'object',
          properties: shape,
          required: Object.keys(shape).filter(
            (key) => !shape[key].isOptional()
          ),
        },
      };
    }),
  };
});

// Handle call tool request
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  const tool = allTools[name as keyof typeof allTools];
  if (!tool) {
    return {
      content: [
        {
          type: 'text',
          text: `Unknown tool: ${name}`,
        },
      ],
      isError: true,
    };
  }

  try {
    // Validate input
    const validatedArgs = tool.inputSchema.parse(args);

    // Execute tool
    const response = await tool.handler(codaClient, validatedArgs);

    // Handle errors from Coda API
    if (response.error) {
      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify(
              {
                error: response.error.message,
                statusCode: response.error.statusCode,
                statusMessage: response.error.statusMessage,
              },
              null,
              2
            ),
          },
        ],
        isError: true,
      };
    }

    // Return successful response
    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify(response.data, null, 2),
        },
      ],
    };
  } catch (error) {
    return {
      content: [
        {
          type: 'text',
          text: `Error executing tool: ${error instanceof Error ? error.message : String(error)}`,
        },
      ],
      isError: true,
    };
  }
});

// Start the server
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error('Coda MCP Server running on stdio');
}

main().catch((error) => {
  console.error('Fatal error:', error);
  process.exit(1);
});
