# Coda MCP Server

A Model Context Protocol (MCP) server providing full access to the [Coda API v1](https://coda.io/developers/apis/v1). This enables AI coding agents like Claude to interact with Coda docs, tables, rows, formulas, and more.

## Features

- **51 tools** covering the complete Coda API surface
- Full CRUD operations on docs, pages, tables, and rows
- Formula and control access
- Permission and sharing management
- Publishing and folder operations
- Custom domain management
- Async operation tracking

## Installation

```bash
npm install
npm run build
```

## Configuration

Set your Coda API key as an environment variable:

```bash
export CODA_API_KEY=your-api-key-here
```

You can get a Coda API key from [https://coda.io/account](https://coda.io/account) under Account Settings > API.

## Usage

### Standalone

Run the server directly:

```bash
node build/index.js
```

### With MCP Inspector

Test the server with the MCP Inspector:

```bash
npx @modelcontextprotocol/inspector node build/index.js
```

### With Claude Desktop

Add to your Claude Desktop MCP configuration:

**macOS**: `~/Library/Application Support/Claude/claude_desktop_config.json`

**Windows**: `%APPDATA%\Claude\claude_desktop_config.json`

```json
{
  "mcpServers": {
    "coda": {
      "command": "node",
      "args": ["/absolute/path/to/coda-io-mcp/build/index.js"],
      "env": {
        "CODA_API_KEY": "your-api-key-here"
      }
    }
  }
}
```

## Available Tools

### Account (1 tool)
- `coda_whoami` - Get authenticated user info

### Docs (5 tools)
- `coda_list_docs` - List accessible docs
- `coda_create_doc` - Create new doc
- `coda_get_doc` - Get doc metadata
- `coda_update_doc` - Update doc title
- `coda_delete_doc` - Delete a doc

### Pages (9 tools)
- `coda_list_pages` - List pages in a doc
- `coda_create_page` - Create a new page
- `coda_get_page` - Get page info
- `coda_update_page` - Update page
- `coda_delete_page` - Delete page
- `coda_list_page_content` - List page content
- `coda_delete_page_content` - Delete page content
- `coda_export_page` - Start page export
- `coda_get_export_status` - Check export status

### Tables (2 tools)
- `coda_list_tables` - List tables and views
- `coda_get_table` - Get table info

### Columns (2 tools)
- `coda_list_columns` - List columns in a table
- `coda_get_column` - Get column info

### Rows (7 tools)
- `coda_list_rows` - List rows with filtering
- `coda_upsert_rows` - Insert or update rows
- `coda_delete_rows` - Bulk delete rows
- `coda_get_row` - Get single row
- `coda_update_row` - Update row
- `coda_delete_row` - Delete row
- `coda_push_button` - Push a button

### Formulas (2 tools)
- `coda_list_formulas` - List formulas
- `coda_get_formula` - Get formula value

### Controls (2 tools)
- `coda_list_controls` - List controls
- `coda_get_control` - Get control value

### Permissions (7 tools)
- `coda_get_sharing_metadata` - Get sharing info
- `coda_list_permissions` - List permissions
- `coda_add_permission` - Add permission
- `coda_delete_permission` - Remove permission
- `coda_search_principals` - Search users/groups
- `coda_get_acl_settings` - Get ACL settings
- `coda_update_acl_settings` - Update ACL settings

### Publishing (3 tools)
- `coda_list_categories` - List doc categories
- `coda_publish_doc` - Publish to gallery
- `coda_unpublish_doc` - Unpublish from gallery

### Folders (5 tools)
- `coda_list_folders` - List folders
- `coda_create_folder` - Create folder
- `coda_get_folder` - Get folder info
- `coda_update_folder` - Update folder
- `coda_delete_folder` - Delete folder

### Custom Domains (5 tools)
- `coda_list_domains` - List custom domains
- `coda_add_domain` - Add custom domain
- `coda_update_domain` - Update domain
- `coda_delete_domain` - Remove domain
- `coda_get_domain_provider` - Get DNS provider

### Mutations (1 tool)
- `coda_get_mutation_status` - Check async operation status

## Example Usage

Once configured with Claude Desktop, you can ask Claude to:

- "List all my Coda docs"
- "Create a new doc called 'Project Tracker'"
- "Add a row to the Tasks table with Status: 'In Progress'"
- "Get the value of the 'Total Revenue' formula"
- "Share the doc with user@example.com as editor"
- "Export the Requirements page as markdown"

## Development

```bash
# Install dependencies
npm install

# Build
npm run build

# Watch mode for development
npm run watch
```

## License

MIT
