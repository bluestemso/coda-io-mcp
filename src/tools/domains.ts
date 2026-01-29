/**
 * Custom domain tools - Custom domain operations
 */

import { z } from 'zod';
import { CodaClient } from '../coda-client.js';

export const domainsTools = {
  coda_list_domains: {
    description: 'List custom domains for a doc',
    inputSchema: z.object({
      docId: z.string().describe('ID of the doc'),
    }),
    handler: async (client: CodaClient, args: { docId: string }) => {
      return await client.get(`/docs/${args.docId}/domains`);
    },
  },

  coda_add_domain: {
    description: 'Add a custom domain to a doc',
    inputSchema: z.object({
      docId: z.string().describe('ID of the doc'),
      domain: z.string().describe('Custom domain to add'),
    }),
    handler: async (client: CodaClient, args: any) => {
      const { docId, domain } = args;
      return await client.post(`/docs/${docId}/domains`, { domain });
    },
  },

  coda_update_domain: {
    description: 'Update a custom domain for a doc',
    inputSchema: z.object({
      docId: z.string().describe('ID of the doc'),
      domain: z.string().describe('Custom domain to update'),
      properties: z.object({
        redirectEnabled: z.boolean().optional().describe('Enable redirect'),
      }).describe('Properties to update'),
    }),
    handler: async (client: CodaClient, args: any) => {
      const { docId, domain, properties } = args;
      return await client.patch(`/docs/${docId}/domains/${domain}`, properties);
    },
  },

  coda_delete_domain: {
    description: 'Remove a custom domain from a doc',
    inputSchema: z.object({
      docId: z.string().describe('ID of the doc'),
      domain: z.string().describe('Custom domain to remove'),
    }),
    handler: async (client: CodaClient, args: { docId: string; domain: string }) => {
      return await client.delete(`/docs/${args.docId}/domains/${args.domain}`);
    },
  },

  coda_get_domain_provider: {
    description: 'Get the DNS provider for a domain',
    inputSchema: z.object({
      domain: z.string().describe('Domain to check'),
    }),
    handler: async (client: CodaClient, args: { domain: string }) => {
      return await client.get(`/domains/provider/${args.domain}`);
    },
  },
};
