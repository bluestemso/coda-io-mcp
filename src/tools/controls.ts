/**
 * Control tools - Control operations
 */

import { z } from 'zod';
import { CodaClient } from '../coda-client.js';

export const controlsTools = {
  coda_list_controls: {
    description: 'List controls in a doc',
    inputSchema: z.object({
      docId: z.string().describe('ID of the doc'),
      limit: z.number().optional().describe('Maximum number of results'),
      pageToken: z.string().optional().describe('Token for pagination'),
      sortBy: z.enum(['name', 'createdAt', 'updatedAt']).optional().describe('Property to sort by'),
    }),
    handler: async (client: CodaClient, args: any) => {
      const { docId, ...queryParams } = args;
      return await client.get(`/docs/${docId}/controls`, queryParams);
    },
  },

  coda_get_control: {
    description: 'Get the value of a specific control',
    inputSchema: z.object({
      docId: z.string().describe('ID of the doc'),
      controlIdOrName: z.string().describe('ID or name of the control'),
    }),
    handler: async (client: CodaClient, args: { docId: string; controlIdOrName: string }) => {
      return await client.get(`/docs/${args.docId}/controls/${args.controlIdOrName}`);
    },
  },
};
