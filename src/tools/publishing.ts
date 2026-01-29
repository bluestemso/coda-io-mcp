/**
 * Publishing tools - Doc publishing operations
 */

import { z } from 'zod';
import { CodaClient } from '../coda-client.js';

export const publishingTools = {
  coda_list_categories: {
    description: 'List available doc categories for publishing',
    inputSchema: z.object({}),
    handler: async (client: CodaClient, args: {}) => {
      return await client.get('/categories');
    },
  },

  coda_publish_doc: {
    description: 'Publish a doc to the gallery',
    inputSchema: z.object({
      docId: z.string().describe('ID of the doc'),
      slug: z.string().optional().describe('URL slug for the published doc'),
      discoverable: z.boolean().optional().describe('Make doc discoverable in gallery'),
      earnCredit: z.boolean().optional().describe('Earn credit for published doc'),
      categoryNames: z.array(z.string()).optional().describe('Category names for the doc'),
      mode: z.enum(['view', 'play', 'edit']).optional().describe('Interaction mode for published doc'),
    }),
    handler: async (client: CodaClient, args: any) => {
      const { docId, ...body } = args;
      return await client.put(`/docs/${docId}/publish`, body);
    },
  },

  coda_unpublish_doc: {
    description: 'Unpublish a doc from the gallery',
    inputSchema: z.object({
      docId: z.string().describe('ID of the doc'),
    }),
    handler: async (client: CodaClient, args: { docId: string }) => {
      return await client.delete(`/docs/${args.docId}/publish`);
    },
  },
};
