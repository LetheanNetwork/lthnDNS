# Wails3 Bindings Directory

This directory will contain **auto-generated TypeScript/JavaScript bindings** from your Wails3 Go backend services.

## What Are Bindings?

Wails3 automatically generates TypeScript functions that map to your Go service methods. This provides:
- Type-safe frontend calls to backend Go functions
- Auto-generated JSDoc comments with type information
- Promise-based async APIs
- Direct method calls without manual IPC wiring

## How Bindings Are Generated

When you run:
```bash
wails3 generate bindings
```

Wails3 will:
1. Scan all registered Go services (from `application.NewService()` calls in main.go)
2. Generate JavaScript/TypeScript files for each service
3. Place them in this directory, organized by Go package path

## Expected Structure

After generation, this directory will contain:
```
bindings/
└── github.com/
    └── yourorg/
        └── yourproject/
            ├── nodeservice.js
            ├── walletservice.js
            ├── settingservice.js
            ├── ledgerservice.js
            ├── dbservice.js
            ├── analyticsservice.js
            ├── connectionsservice.js
            ├── shakedexservice.js
            ├── claimservice.js
            ├── loggerservice.js
            └── hip2service.js
```

## Example Generated Binding

For a Go service like:
```go
type NodeService struct{}

func (n *NodeService) GetInfo() (map[string]interface{}, error) {
    return map[string]interface{}{
        "version": "1.0.0",
        "network": "mainnet",
    }, nil
}
```

Wails3 generates:
```javascript
// nodeservice.js
import { Call as $Call } from "@wailsio/runtime";

/**
 * @returns {Promise<Record<string, any>>}
 */
export function GetInfo() {
    return $Call.ByID(123456789);
}
```

## Usage in Angular

Import generated bindings in your Angular services:
```typescript
import { GetInfo } from '../../bindings/github.com/yourorg/yourproject/nodeservice';

@Injectable({ providedIn: 'root' })
export class NodeService {
    async getInfo() {
        return await GetInfo();
    }
}
```

## Git Ignore

Since these files are auto-generated, you may want to add to `.gitignore`:
```
# Auto-generated Wails3 bindings
/bindings/**/*.js
/bindings/**/*.ts
!/bindings/README.md
```

Or commit them if you want to track API changes.

## Current Status

⚠️ **Not yet generated** - Bindings will be created once:
1. Go backend services are implemented
2. Services are registered in Wails3 main.go
3. `wails3 generate bindings` is run

See `../WAILS3_INTEGRATION.md` for complete integration guide.
