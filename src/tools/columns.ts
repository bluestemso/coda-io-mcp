/**
 * Column tools - Column operations
 */

import { z } from 'zod';
import { CodaClient } from '../coda-client.js';

export const columnsTools = {
  coda_list_columns: {
    description: 'List columns in a table',
    inputSchema: z.object({
      docId: z.string().describe('ID of the doc'),
      tableIdOrName: z.string().describe('ID or name of the table'),
      limit: z.number().optional().describe('Maximum number of results'),
      pageToken: z.string().optional().describe('Token for pagination'),
    }),
    handler: async (client: CodaClient, args: any) => {
      const { docId, tableIdOrName, ...queryParams } = args;
      return await client.get(`/docs/${docId}/tables/${tableIdOrName}/columns`, queryParams);
    },
  },

  coda_get_column: {
    description: 'Get information about a specific column',
    inputSchema: z.object({
      docId: z.string().describe('ID of the doc'),
      tableIdOrName: z.string().describe('ID or name of the table'),
      columnIdOrName: z.string().describe('ID or name of the column'),
    }),
    handler: async (client: CodaClient, args: { docId: string; tableIdOrName: string; columnIdOrName: string }) => {
      return await client.get(`/docs/${args.docId}/tables/${args.tableIdOrName}/columns/${args.columnIdOrName}`);
    },
  },
};
