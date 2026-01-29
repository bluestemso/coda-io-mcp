/**
 * Account tools - whoami
 */

import { z } from 'zod';
import { CodaClient } from '../coda-client.js';

export const accountTools = {
  coda_whoami: {
    description: 'Get information about the authenticated user',
    inputSchema: z.object({}),
    handler: async (client: CodaClient, args: {}) => {
      return await client.get('/whoami');
    },
  },
};
