/**
 * Row tools - Row CRUD operations and button pushing
 */

import { z } from 'zod';
import { CodaClient } from '../coda-client.js';

export const rowsTools = {
  coda_list_rows: {
    description: 'List rows in a table with optional filtering and sorting',
    inputSchema: z.object({
      docId: z.string().describe('ID of the doc'),
      tableIdOrName: z.string().describe('ID or name of the table'),
      query: z.string().optional().describe('Coda formula to filter rows'),
      sortBy: z.string().optional().describe('Column ID or name to sort by (prefix with - for descending)'),
      useColumnNames: z.boolean().optional().describe('Use column names instead of IDs in response'),
      valueFormat: z.enum(['simple', 'simpleWithArrays', 'rich']).optional().describe('Format for cell values'),
      visibleOnly: z.boolean().optional().describe('Return only visible rows'),
      limit: z.number().optional().describe('Maximum number of results'),
      pageToken: z.string().optional().describe('Token for pagination'),
      syncToken: z.string().optional().describe('Token for syncing changes'),
    }),
    handler: async (client: CodaClient, args: any) => {
      const { docId, tableIdOrName, ...queryParams } = args;
      return await client.get(`/docs/${docId}/tables/${tableIdOrName}/rows`, queryParams);
    },
  },

  coda_upsert_rows: {
    description: 'Insert or update rows in a table',
    inputSchema: z.object({
      docId: z.string().describe('ID of the doc'),
      tableIdOrName: z.string().describe('ID or name of the table'),
      rows: z.array(z.object({
        cells: z.array(z.object({
          column: z.string().describe('Column ID or name'),
          value: z.any().describe('Cell value'),
        })),
      })).describe('Array of rows to upsert'),
      keyColumns: z.array(z.string()).optional().describe('Column IDs to use as merge keys for upsert'),
      disableParsing: z.boolean().optional().describe('Disable parsing of cell values'),
    }),
    handler: async (client: CodaClient, args: any) => {
      const { docId, tableIdOrName, disableParsing, ...body } = args;
      const queryParams = disableParsing !== undefined ? { disableParsing } : undefined;
      return await client.post(`/docs/${docId}/tables/${tableIdOrName}/rows`, body, queryParams);
    },
  },

  coda_delete_rows: {
    description: 'Delete multiple rows from a table',
    inputSchema: z.object({
      docId: z.string().describe('ID of the doc'),
      tableIdOrName: z.string().describe('ID or name of the table'),
      rowIds: z.array(z.string()).describe('Array of row IDs to delete'),
    }),
    handler: async (client: CodaClient, args: any) => {
      const { docId, tableIdOrName, rowIds } = args;
      return await client.delete(`/docs/${docId}/tables/${tableIdOrName}/rows`, { rowIds });
    },
  },

  coda_get_row: {
    description: 'Get a specific row from a table',
    inputSchema: z.object({
      docId: z.string().describe('ID of the doc'),
      tableIdOrName: z.string().describe('ID or name of the table'),
      rowIdOrName: z.string().describe('ID or name of the row'),
      useColumnNames: z.boolean().optional().describe('Use column names instead of IDs'),
      valueFormat: z.enum(['simple', 'simpleWithArrays', 'rich']).optional().describe('Format for cell values'),
    }),
    handler: async (client: CodaClient, args: any) => {
      const { docId, tableIdOrName, rowIdOrName, ...queryParams } = args;
      return await client.get(`/docs/${docId}/tables/${tableIdOrName}/rows/${rowIdOrName}`, queryParams);
    },
  },

  coda_update_row: {
    description: 'Update a specific row in a table',
    inputSchema: z.object({
      docId: z.string().describe('ID of the doc'),
      tableIdOrName: z.string().describe('ID or name of the table'),
      rowIdOrName: z.string().describe('ID or name of the row'),
      row: z.object({
        cells: z.array(z.object({
          column: z.string().describe('Column ID or name'),
          value: z.any().describe('Cell value'),
        })),
      }).describe('Row data to update'),
      disableParsing: z.boolean().optional().describe('Disable parsing of cell values'),
    }),
    handler: async (client: CodaClient, args: any) => {
      const { docId, tableIdOrName, rowIdOrName, row, disableParsing } = args;
      const queryParams = disableParsing !== undefined ? { disableParsing } : undefined;
      return await client.put(`/docs/${docId}/tables/${tableIdOrName}/rows/${rowIdOrName}`, row, queryParams);
    },
  },

  coda_delete_row: {
    description: 'Delete a specific row from a table',
    inputSchema: z.object({
      docId: z.string().describe('ID of the doc'),
      tableIdOrName: z.string().describe('ID or name of the table'),
      rowIdOrName: z.string().describe('ID or name of the row'),
    }),
    handler: async (client: CodaClient, args: { docId: string; tableIdOrName: string; rowIdOrName: string }) => {
      return await client.delete(`/docs/${args.docId}/tables/${args.tableIdOrName}/rows/${args.rowIdOrName}`);
    },
  },

  coda_push_button: {
    description: 'Push a button in a specific row',
    inputSchema: z.object({
      docId: z.string().describe('ID of the doc'),
      tableIdOrName: z.string().describe('ID or name of the table'),
      rowIdOrName: z.string().describe('ID or name of the row'),
      columnIdOrName: z.string().describe('ID or name of the button column'),
    }),
    handler: async (client: CodaClient, args: { docId: string; tableIdOrName: string; rowIdOrName: string; columnIdOrName: string }) => {
      return await client.post(`/docs/${args.docId}/tables/${args.tableIdOrName}/rows/${args.rowIdOrName}/buttons/${args.columnIdOrName}`, {});
    },
  },
};
