/**
 * Formula tools - Formula operations
 */

import { z } from 'zod';
import { CodaClient } from '../coda-client.js';

export const formulasTools = {
  coda_list_formulas: {
    description: 'List formulas in a doc',
    inputSchema: z.object({
      docId: z.string().describe('ID of the doc'),
      limit: z.number().optional().describe('Maximum number of results'),
      pageToken: z.string().optional().describe('Token for pagination'),
      sortBy: z.enum(['name', 'createdAt', 'updatedAt']).optional().describe('Property to sort by'),
    }),
    handler: async (client: CodaClient, args: any) => {
      const { docId, ...queryParams } = args;
      return await client.get(`/docs/${docId}/formulas`, queryParams);
    },
  },

  coda_get_formula: {
    description: 'Get the value of a specific formula',
    inputSchema: z.object({
      docId: z.string().describe('ID of the doc'),
      formulaIdOrName: z.string().describe('ID or name of the formula'),
    }),
    handler: async (client: CodaClient, args: { docId: string; formulaIdOrName: string }) => {
      return await client.get(`/docs/${args.docId}/formulas/${args.formulaIdOrName}`);
    },
  },
};
