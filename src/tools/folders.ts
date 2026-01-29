/**
 * Folder tools - Folder operations
 */

import { z } from 'zod';
import { CodaClient } from '../coda-client.js';

export const foldersTools = {
  coda_list_folders: {
    description: 'List folders in the workspace',
    inputSchema: z.object({
      isOwner: z.boolean().optional().describe('Filter for folders owned by the user'),
      limit: z.number().optional().describe('Maximum number of results'),
      pageToken: z.string().optional().describe('Token for pagination'),
    }),
    handler: async (client: CodaClient, args: any) => {
      return await client.get('/folders', args);
    },
  },

  coda_create_folder: {
    description: 'Create a new folder',
    inputSchema: z.object({
      name: z.string().describe('Name of the folder'),
      parentFolderId: z.string().optional().describe('ID of parent folder'),
      workspaceId: z.string().optional().describe('ID of workspace'),
    }),
    handler: async (client: CodaClient, args: any) => {
      return await client.post('/folders', args);
    },
  },

  coda_get_folder: {
    description: 'Get information about a specific folder',
    inputSchema: z.object({
      folderId: z.string().describe('ID of the folder'),
    }),
    handler: async (client: CodaClient, args: { folderId: string }) => {
      return await client.get(`/folders/${args.folderId}`);
    },
  },

  coda_update_folder: {
    description: 'Update a folder',
    inputSchema: z.object({
      folderId: z.string().describe('ID of the folder'),
      name: z.string().optional().describe('New name for the folder'),
      parentFolderId: z.string().optional().describe('New parent folder ID'),
    }),
    handler: async (client: CodaClient, args: any) => {
      const { folderId, ...body } = args;
      return await client.patch(`/folders/${folderId}`, body);
    },
  },

  coda_delete_folder: {
    description: 'Delete a folder',
    inputSchema: z.object({
      folderId: z.string().describe('ID of the folder to delete'),
    }),
    handler: async (client: CodaClient, args: { folderId: string }) => {
      return await client.delete(`/folders/${args.folderId}`);
    },
  },
};
