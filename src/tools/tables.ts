/**
 * Table tools - Table operations
 */

import { z } from 'zod';
import { CodaClient } from '../coda-client.js';

export const tablesTools = {
  coda_list_tables: {
    description: 'List tables and views in a doc',
    inputSchema: z.object({
      docId: z.string().describe('ID of the doc'),
      limit: z.number().optional().describe('Maximum number of results'),
      pageToken: z.string().optional().describe('Token for pagination'),
      sortBy: z.enum(['name', 'createdAt', 'updatedAt']).optional().describe('Property to sort by'),
      tableTypes: z.array(z.string()).optional().describe('Filter by table types (e.g., ["table", "view"])'),
    }),
    handler: async (client: CodaClient, args: any) => {
      const { docId, ...queryParams } = args;
      return await client.get(`/docs/${docId}/tables`, queryParams);
    },
  },

  coda_get_table: {
    description: 'Get information about a specific table',
    inputSchema: z.object({
      docId: z.string().describe('ID of the doc'),
      tableIdOrName: z.string().describe('ID or name of the table'),
    }),
    handler: async (client: CodaClient, args: { docId: string; tableIdOrName: string }) => {
      return await client.get(`/docs/${args.docId}/tables/${args.tableIdOrName}`);
    },
  },
};
