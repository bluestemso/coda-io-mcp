/**
 * Page tools - Page operations within docs
 */

import { z } from 'zod';
import { CodaClient } from '../coda-client.js';

export const pagesTools = {
  coda_list_pages: {
    description: 'List pages in a doc',
    inputSchema: z.object({
      docId: z.string().describe('ID of the doc'),
      limit: z.number().optional().describe('Maximum number of results'),
      pageToken: z.string().optional().describe('Token for pagination'),
    }),
    handler: async (client: CodaClient, args: any) => {
      const { docId, ...queryParams } = args;
      return await client.get(`/docs/${docId}/pages`, queryParams);
    },
  },

  coda_create_page: {
    description: 'Create a new page in a doc',
    inputSchema: z.object({
      docId: z.string().describe('ID of the doc'),
      name: z.string().optional().describe('Name of the page'),
      subtitle: z.string().optional().describe('Subtitle of the page'),
      iconName: z.string().optional().describe('Icon name for the page'),
      imageUrl: z.string().optional().describe('Image URL for the page'),
      parentPageIdOrName: z.string().optional().describe('ID or name of parent page'),
      pageContent: z.object({
        type: z.enum(['canvas', 'embed']).describe('Type of content'),
        canvasContent: z.object({
          format: z.enum(['markdown', 'html']).optional(),
          content: z.string().optional(),
        }).optional(),
        embedContent: z.object({
          url: z.string().optional(),
          force: z.boolean().optional(),
        }).optional(),
      }).optional().describe('Content for the page'),
    }),
    handler: async (client: CodaClient, args: any) => {
      const { docId, ...body } = args;
      return await client.post(`/docs/${docId}/pages`, body);
    },
  },

  coda_get_page: {
    description: 'Get information about a specific page',
    inputSchema: z.object({
      docId: z.string().describe('ID of the doc'),
      pageIdOrName: z.string().describe('ID or name of the page'),
    }),
    handler: async (client: CodaClient, args: { docId: string; pageIdOrName: string }) => {
      return await client.get(`/docs/${args.docId}/pages/${args.pageIdOrName}`);
    },
  },

  coda_update_page: {
    description: 'Update a page',
    inputSchema: z.object({
      docId: z.string().describe('ID of the doc'),
      pageIdOrName: z.string().describe('ID or name of the page'),
      name: z.string().optional().describe('New name for the page'),
      subtitle: z.string().optional().describe('New subtitle'),
      iconName: z.string().optional().describe('New icon name'),
      imageUrl: z.string().optional().describe('New image URL'),
      contentUpdate: z.object({
        insertionMode: z.enum(['append', 'replace']).optional(),
        canvasContent: z.object({
          format: z.enum(['markdown', 'html']).optional(),
          content: z.string().optional(),
        }).optional(),
      }).optional().describe('Content updates'),
    }),
    handler: async (client: CodaClient, args: any) => {
      const { docId, pageIdOrName, ...body } = args;
      return await client.put(`/docs/${docId}/pages/${pageIdOrName}`, body);
    },
  },

  coda_delete_page: {
    description: 'Delete a page',
    inputSchema: z.object({
      docId: z.string().describe('ID of the doc'),
      pageIdOrName: z.string().describe('ID or name of the page'),
    }),
    handler: async (client: CodaClient, args: { docId: string; pageIdOrName: string }) => {
      return await client.delete(`/docs/${args.docId}/pages/${args.pageIdOrName}`);
    },
  },

  coda_list_page_content: {
    description: 'List content on a page (sections, tables, etc.)',
    inputSchema: z.object({
      docId: z.string().describe('ID of the doc'),
      pageIdOrName: z.string().describe('ID or name of the page'),
      limit: z.number().optional().describe('Maximum number of results'),
      pageToken: z.string().optional().describe('Token for pagination'),
    }),
    handler: async (client: CodaClient, args: any) => {
      const { docId, pageIdOrName, ...queryParams } = args;
      return await client.get(`/docs/${docId}/pages/${pageIdOrName}/content`, queryParams);
    },
  },

  coda_delete_page_content: {
    description: 'Delete content from a page',
    inputSchema: z.object({
      docId: z.string().describe('ID of the doc'),
      pageIdOrName: z.string().describe('ID or name of the page'),
    }),
    handler: async (client: CodaClient, args: { docId: string; pageIdOrName: string }) => {
      return await client.delete(`/docs/${args.docId}/pages/${args.pageIdOrName}/content`);
    },
  },

  coda_export_page: {
    description: 'Start an export of a page',
    inputSchema: z.object({
      docId: z.string().describe('ID of the doc'),
      pageIdOrName: z.string().describe('ID or name of the page'),
      outputFormat: z.enum(['html', 'markdown']).describe('Export format'),
    }),
    handler: async (client: CodaClient, args: any) => {
      const { docId, pageIdOrName, outputFormat } = args;
      return await client.post(`/docs/${docId}/pages/${pageIdOrName}/export`, { outputFormat });
    },
  },

  coda_get_export_status: {
    description: 'Get the status of a page export',
    inputSchema: z.object({
      docId: z.string().describe('ID of the doc'),
      pageIdOrName: z.string().describe('ID or name of the page'),
      requestId: z.string().describe('Request ID from the export operation'),
    }),
    handler: async (client: CodaClient, args: { docId: string; pageIdOrName: string; requestId: string }) => {
      return await client.get(`/docs/${args.docId}/pages/${args.pageIdOrName}/export/${args.requestId}`);
    },
  },
};
