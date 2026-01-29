/**
 * Mutation tools - Check status of async operations
 */

import { z } from 'zod';
import { CodaClient } from '../coda-client.js';

export const mutationsTools = {
  coda_get_mutation_status: {
    description: 'Get the status of an asynchronous mutation',
    inputSchema: z.object({
      requestId: z.string().describe('Request ID from an async operation'),
    }),
    handler: async (client: CodaClient, args: { requestId: string }) => {
      return await client.get(`/mutationStatus/${args.requestId}`);
    },
  },
};
