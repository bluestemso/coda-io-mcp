# Contributing to Coda MCP Server

Thank you for your interest in contributing! This document provides guidelines for contributing to the project.

## Getting Started

1. Fork the repository on GitHub
2. Clone your fork locally:
   ```bash
   git clone https://github.com/YOUR_USERNAME/coda-io-mcp.git
   cd coda-io-mcp
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Create a branch for your changes:
   ```bash
   git checkout -b feature/your-feature-name
   ```

## Development Workflow

### Building

```bash
npm run build
```

### Watch Mode

For active development with auto-rebuild:

```bash
npm run watch
```

### Testing

Set up your Coda API key:

```bash
export CODA_API_KEY=your-test-api-key
```

Test with MCP Inspector:

```bash
npx @modelcontextprotocol/inspector node build/index.js
```

## Project Structure

- `src/index.ts` - Main MCP server entry point
- `src/coda-client.ts` - HTTP client wrapper for Coda API
- `src/tools/` - Tool implementations organized by category:
  - `account.ts` - User account tools
  - `docs.ts` - Document management
  - `pages.ts` - Page operations
  - `tables.ts` - Table operations
  - `columns.ts` - Column operations
  - `rows.ts` - Row CRUD and buttons
  - `formulas.ts` - Formula access
  - `controls.ts` - Control access
  - `permissions.ts` - Sharing and permissions
  - `publishing.ts` - Doc publishing
  - `folders.ts` - Folder management
  - `domains.ts` - Custom domains
  - `mutations.ts` - Async operation tracking

## Adding New Tools

To add a new tool:

1. Identify the appropriate tool file in `src/tools/` (or create a new one)
2. Add your tool following this pattern:

```typescript
export const yourCategoryTools = {
  coda_your_tool_name: {
    description: 'Clear description of what the tool does',
    inputSchema: z.object({
      requiredParam: z.string().describe('Description'),
      optionalParam: z.string().optional().describe('Description'),
    }),
    handler: async (client: CodaClient, args: any) => {
      const { requiredParam, optionalParam } = args;
      return await client.get(`/your/endpoint`, { optionalParam });
    },
  },
};
```

3. Export your tools in `src/tools/index.ts`
4. Build and test your changes

## Code Style

- Use TypeScript strict mode
- Follow existing code patterns
- Use descriptive variable and function names
- Add JSDoc comments for complex logic
- Keep tool descriptions clear and concise

## Committing Changes

1. Make sure your code builds without errors:
   ```bash
   npm run build
   ```

2. Commit your changes with a clear message:
   ```bash
   git commit -m "Add support for XYZ feature"
   ```

3. Push to your fork:
   ```bash
   git push origin feature/your-feature-name
   ```

4. Open a Pull Request on GitHub

## Pull Request Guidelines

- Provide a clear description of the changes
- Reference any related issues
- Ensure the code builds successfully
- Test your changes with real Coda API calls when possible
- Keep PRs focused on a single feature or fix

## Reporting Issues

When reporting issues, please include:

- A clear description of the problem
- Steps to reproduce
- Expected vs actual behavior
- Your environment (OS, Node version, etc.)
- Relevant error messages or logs

## Questions?

Feel free to open an issue for questions or discussions about potential features.

## License

By contributing, you agree that your contributions will be licensed under the MIT License.
