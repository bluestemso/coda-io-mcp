/**
 * Permission tools - ACL and sharing operations
 */

import { z } from 'zod';
import { CodaClient } from '../coda-client.js';

export const permissionsTools = {
  coda_get_sharing_metadata: {
    description: 'Get sharing metadata for a doc',
    inputSchema: z.object({
      docId: z.string().describe('ID of the doc'),
    }),
    handler: async (client: CodaClient, args: { docId: string }) => {
      return await client.get(`/docs/${args.docId}/acl/metadata`);
    },
  },

  coda_list_permissions: {
    description: 'List permissions for a doc',
    inputSchema: z.object({
      docId: z.string().describe('ID of the doc'),
      limit: z.number().optional().describe('Maximum number of results'),
      pageToken: z.string().optional().describe('Token for pagination'),
    }),
    handler: async (client: CodaClient, args: any) => {
      const { docId, ...queryParams } = args;
      return await client.get(`/docs/${docId}/acl/permissions`, queryParams);
    },
  },

  coda_add_permission: {
    description: 'Add a permission to a doc',
    inputSchema: z.object({
      docId: z.string().describe('ID of the doc'),
      access: z.enum(['readonly', 'write', 'comment']).describe('Access level to grant'),
      principal: z.object({
        type: z.enum(['email', 'domain', 'anyone']).describe('Type of principal'),
        email: z.string().optional().describe('Email address (required if type is "email")'),
      }).describe('Principal to grant access to'),
      suppressEmail: z.boolean().optional().describe('Suppress notification email'),
    }),
    handler: async (client: CodaClient, args: any) => {
      const { docId, ...body } = args;
      return await client.post(`/docs/${docId}/acl/permissions`, body);
    },
  },

  coda_delete_permission: {
    description: 'Remove a permission from a doc',
    inputSchema: z.object({
      docId: z.string().describe('ID of the doc'),
      permissionId: z.string().describe('ID of the permission to remove'),
    }),
    handler: async (client: CodaClient, args: { docId: string; permissionId: string }) => {
      return await client.delete(`/docs/${args.docId}/acl/permissions/${args.permissionId}`);
    },
  },

  coda_search_principals: {
    description: 'Search for users or groups to share with',
    inputSchema: z.object({
      docId: z.string().describe('ID of the doc'),
      search: z.string().describe('Search query'),
    }),
    handler: async (client: CodaClient, args: any) => {
      const { docId, search } = args;
      return await client.get(`/docs/${docId}/acl/principals/search`, { search });
    },
  },

  coda_get_acl_settings: {
    description: 'Get ACL settings for a doc',
    inputSchema: z.object({
      docId: z.string().describe('ID of the doc'),
    }),
    handler: async (client: CodaClient, args: { docId: string }) => {
      return await client.get(`/docs/${args.docId}/acl/settings`);
    },
  },

  coda_update_acl_settings: {
    description: 'Update ACL settings for a doc',
    inputSchema: z.object({
      docId: z.string().describe('ID of the doc'),
      allowEditorsToChangePermissions: z.boolean().optional().describe('Allow editors to change permissions'),
      allowViewersToRequestEdit: z.boolean().optional().describe('Allow viewers to request edit access'),
      allowViewersToRequestComment: z.boolean().optional().describe('Allow viewers to request comment access'),
    }),
    handler: async (client: CodaClient, args: any) => {
      const { docId, ...body } = args;
      return await client.patch(`/docs/${docId}/acl/settings`, body);
    },
  },
};
