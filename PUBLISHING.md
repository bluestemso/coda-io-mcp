# Publishing coda-io-mcp to npm

## Current Status

✅ Package is ready to publish!

- Package name `coda-io-mcp` is available on npm
- Logged in as `bluestem`
- Version `0.1.0` configured
- `publishConfig: { access: "public" }` set
- Build successful
- README updated with Quick Start (npx) instructions
- Dry run completed successfully

## Publish Now

Run this command to publish:

```bash
npm publish
```

This will:
1. Run the `prepare` script (builds the project)
2. Upload to npm registry as `coda-io-mcp@0.1.0`
3. Make it available via `npx coda-io-mcp@latest`

## Verification Steps

After publishing, test the installation:

### 1. Test npx execution
```bash
CODA_API_KEY=test npx -y coda-io-mcp@latest
```
Expected output: "Coda MCP Server running on stdio"

### 2. Test global install
```bash
npm install -g coda-io-mcp@latest
which coda-io-mcp
```

### 3. Test in Claude Desktop

Update your config at:
- macOS: `~/Library/Application Support/Claude/claude_desktop_config.json`
- Windows: `%APPDATA%\Claude\claude_desktop_config.json`

```json
{
  "mcpServers": {
    "coda": {
      "command": "npx",
      "args": ["-y", "coda-io-mcp@latest"],
      "env": {
        "CODA_API_KEY": "your-real-api-key"
      }
    }
  }
}
```

Restart Claude Desktop and verify:
- Ask: "List my Coda docs"
- Tools should appear and work

### 4. Verify npm package page

Visit: https://www.npmjs.com/package/coda-io-mcp

Check:
- README renders correctly
- Version shows `0.1.0`
- Quick Start instructions are visible

## Future Updates

When you want to publish updates:

1. Make your code changes
2. Update version in package.json:
   - Patch (bug fixes): `0.1.1`
   - Minor (new features): `0.2.0`
   - Major (breaking changes): `1.0.0`
3. Build: `npm run build`
4. Commit and push to GitHub
5. Create git tag: `git tag v0.1.1 && git push --tags`
6. Publish: `npm publish`

Users with `@latest` in their config will get updates automatically on Claude Desktop restart.

## What Changed

### Updated Files

**package.json**
- Already had `publishConfig: { access: "public" }`
- Version set to `0.1.0`

**README.md**
- Added Quick Start section at the top
- Reorganized Installation section with npx as Option 1 (Recommended)
- GitHub clone moved to Option 2 (For Development)
- Global npm install as Option 3
- Moved Prerequisites section after Installation

**build/index.js**
- Verified shebang: `#!/usr/bin/env node`
- Verified executable permissions: `-rwxr-xr-x`

## Benefits of npm Publishing

✅ Users don't need to know file paths
✅ Automatic updates with `@latest`
✅ Works everywhere (macOS/Windows/Linux)
✅ No git required for end users
✅ Simple copy-paste configuration
