/**
 * Document tools - CRUD operations for docs
 */

import { z } from 'zod';
import { CodaClient } from '../coda-client.js';

export const docsTools = {
  coda_list_docs: {
    description: 'List accessible Coda docs',
    inputSchema: z.object({
      isOwner: z.boolean().optional().describe('Filter for docs owned by the user'),
      query: z.string().optional().describe('Search query to filter docs'),
      sourceDoc: z.string().optional().describe('Filter for docs copied from this source doc'),
      isStarred: z.boolean().optional().describe('Filter for starred docs'),
      inGallery: z.boolean().optional().describe('Filter for docs in the gallery'),
      workspaceId: z.string().optional().describe('Filter for docs in a specific workspace'),
      folderId: z.string().optional().describe('Filter for docs in a specific folder'),
      limit: z.number().optional().describe('Maximum number of results (default 25, max 100)'),
      pageToken: z.string().optional().describe('Token for pagination'),
    }),
    handler: async (client: CodaClient, args: any) => {
      return await client.get('/docs', args);
    },
  },

  coda_create_doc: {
    description: 'Create a new Coda doc',
    inputSchema: z.object({
      title: z.string().optional().describe('Title for the new doc'),
      sourceDoc: z.string().optional().describe('ID of doc to copy from'),
      timezone: z.string().optional().describe('Timezone for the doc (e.g., "America/Los_Angeles")'),
      folderId: z.string().optional().describe('ID of folder to create doc in'),
      initialPage: z.object({
        name: z.string().optional().describe('Name of the initial page'),
        subtitle: z.string().optional().describe('Subtitle of the initial page'),
        iconName: z.string().optional().describe('Icon name for the page'),
        imageUrl: z.string().optional().describe('Image URL for the page'),
      }).optional().describe('Configuration for the initial page'),
    }),
    handler: async (client: CodaClient, args: any) => {
      return await client.post('/docs', args);
    },
  },

  coda_get_doc: {
    description: 'Get metadata for a specific doc',
    inputSchema: z.object({
      docId: z.string().describe('ID of the doc'),
    }),
    handler: async (client: CodaClient, args: { docId: string }) => {
      return await client.get(`/docs/${args.docId}`);
    },
  },

  coda_update_doc: {
    description: 'Update a doc (currently only supports updating the title)',
    inputSchema: z.object({
      docId: z.string().describe('ID of the doc'),
      title: z.string().describe('New title for the doc'),
    }),
    handler: async (client: CodaClient, args: { docId: string; title: string }) => {
      return await client.patch(`/docs/${args.docId}`, { title: args.title });
    },
  },

  coda_delete_doc: {
    description: 'Delete a doc',
    inputSchema: z.object({
      docId: z.string().describe('ID of the doc to delete'),
    }),
    handler: async (client: CodaClient, args: { docId: string }) => {
      return await client.delete(`/docs/${args.docId}`);
    },
  },
};
