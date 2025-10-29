# Wails3 Integration Guide

## Architecture Overview

This Angular application was initially built with stub services to replace Electron IPC. Now prepared for **Wails3** integration as the native desktop wrapper.

## Wails3 vs Electron Architecture

### Electron IPC Pattern (Old)
- **Backend**: Node.js main process with IPC handlers
- **Communication**: `ipcRenderer.send()` / `ipcMain.on()` message passing
- **Frontend**: Import client stubs that wrap IPC calls
- **Type Safety**: Manual TypeScript interfaces

### Wails3 Pattern (New)
- **Backend**: Go services with exported methods
- **Communication**: Direct method calls via auto-generated bindings
- **Frontend**: Import generated bindings from `/bindings` directory
- **Type Safety**: Auto-generated TypeScript definitions with JSDoc
- **Runtime**: `@wailsio/runtime` package provides Call, Events, and application APIs

## Service Mapping

### Current IPC Stubs → Wails3 Go Services

| Current Service | Methods | Wails3 Implementation |
|----------------|---------|----------------------|
| `Node` | 30 blockchain/node methods | Go `NodeService` struct with exported methods |
| `Wallet` | 70 wallet/transaction methods | Go `WalletService` struct |
| `Setting` | 7 config methods | Go `SettingService` struct |
| `Ledger` | 2 hardware wallet methods | Go `LedgerService` struct |
| `DB` | 6 database methods | Go `DBService` struct |
| `Analytics` | 4 tracking methods | Go `AnalyticsService` struct |
| `Connections` | 4 network methods | Go `ConnectionsService` struct |
| `Shakedex` | 15 exchange methods | Go `ShakedexService` struct |
| `Claim` | 1 airdrop method | Go `ClaimService` struct |
| `Logger` | 5 logging methods | Go `LoggerService` struct |
| `Hip2` | 4 HIP-2 protocol methods | Go `Hip2Service` struct |

### File Operations

**Current**: `FileDialogService` uses web File System Access API
**Wails3**: Should use `application.OpenFileDialog()` / `application.SaveFileDialog()` via Go service bindings

Example Wails3 file dialog pattern:
```go
// Go backend service
type FileService struct{}

func (f *FileService) OpenFile(title string, filters map[string]string) (string, error) {
    return application.OpenFileDialog().
        SetTitle(title).
        CanChooseFiles(true).
        PromptForSingleSelection()
}
```

```typescript
// Auto-generated frontend binding (in bindings/fileservice.js)
export function OpenFile(title: string, filters: Record<string, string>): Promise<string> {
    return $Call.ByID(12345678, title, filters);
}
```

```typescript
// Angular service usage
import { OpenFile } from '../bindings/fileservice';

async selectFile() {
    const path = await OpenFile('Select a file', {'Text': '*.txt'});
}
```

## Integration Steps

### 1. Backend: Create Go Services
In your Wails3 Go backend (e.g., `/backend` directory):

```go
// backend/services/node_service.go
package services

type NodeService struct {
    // ... state
}

func (n *NodeService) Start() error { /* ... */ }
func (n *NodeService) Stop() error { /* ... */ }
func (n *NodeService) GetInfo() (map[string]interface{}, error) { /* ... */ }
// ... all 30 Node methods
```

Register services in `main.go`:
```go
app := application.New(application.Options{
    Services: []application.Service{
        application.NewService(&services.NodeService{}),
        application.NewService(&services.WalletService{}),
        application.NewService(&services.SettingService{}),
        // ... all services
    },
})
```

### 2. Generate Bindings
Run Wails3 binding generation:
```bash
wails3 generate bindings
```

This creates `frontend/bindings/` directory with auto-generated TypeScript/JavaScript files:
```
frontend/bindings/
  github.com/yourorg/yourproject/
    nodeservice.js
    walletservice.js
    settingservice.js
    ...
```

### 3. Frontend: Replace Stubs with Bindings

**Before** (current stub):
```typescript
import { IPC } from './services/ipc/stubs';

// Throws NotImplementedError
const info = await IPC.Node.getInfo();
```

**After** (Wails3 bindings):
```typescript
import { GetInfo } from '../bindings/github.com/yourorg/yourproject/nodeservice';

// Calls Go backend method
const info = await GetInfo();
```

### 4. Update Angular Services

Create wrapper services that:
1. Detect if running in Wails3 environment
2. Use generated bindings when available
3. Fall back to web-compatible implementations otherwise

Example pattern:
```typescript
import { Injectable } from '@angular/core';

// Conditional import of Wails3 bindings
let WailsNodeService: any = null;
try {
    WailsNodeService = await import('../bindings/.../nodeservice');
} catch {}

@Injectable({ providedIn: 'root' })
export class NodeService {
    async getInfo() {
        if (WailsNodeService) {
            return await WailsNodeService.GetInfo();
        }
        // Fallback for pure web mode
        throw new Error('Node service requires Wails3 backend');
    }
}
```

## Current File Structure

```
new/
├── src/
│   ├── app/
│   │   ├── services/
│   │   │   ├── ipc/
│   │   │   │   └── stubs.ts          # All IPC method stubs (150+ methods)
│   │   │   ├── file-dialog.service.ts # Web File System Access API
│   │   │   ├── clipboard.service.ts    # Web Clipboard API (no changes needed)
│   │   │   ├── notifications.service.ts
│   │   │   ├── storage.service.ts
│   │   │   └── hardware-wallet.service.ts
│   │   ├── pages/                    # 6 placeholder pages with Web Awesome
│   │   └── app.component.ts
│   └── index.html                     # Includes Web Awesome CDN
└── WAILS3_INTEGRATION.md             # This file
```

## Expected Structure After Wails3 Integration

```
new/
├── bindings/                          # AUTO-GENERATED by Wails3
│   └── github.com/yourorg/yourproject/
│       ├── nodeservice.js
│       ├── walletservice.js
│       └── ... (11 services)
├── src/
│   ├── app/
│   │   ├── services/
│   │   │   ├── wails/                # NEW: Wails3 wrapper services
│   │   │   │   ├── node.service.ts
│   │   │   │   ├── wallet.service.ts
│   │   │   │   └── ... (wraps bindings)
│   │   │   ├── file-dialog.service.ts # Updated to use Wails3 dialogs
│   │   │   └── ...
│   └── index.html                     # Add: <script src="/wails/runtime.js"></script>
└── WAILS3_INTEGRATION.md
```

## Key Wails3 APIs

### Runtime Events
```typescript
import { Events } from '@wailsio/runtime';

// Listen to events from Go backend
Events.On('blockchain:newBlock', (event) => {
    console.log('New block:', event.data);
});

// Emit events to Go backend
Events.Emit('frontend:userAction', { action: 'bid', name: 'example' });
```

### File Dialogs (via Go service)
See file operations mapping above.

### Window Operations
```typescript
import { Window } from '@wailsio/runtime';

await Window.SetTitle('My App');
await Window.Minimize();
```

## Testing Strategy

1. **Pure Web Mode**: Current state - all stubs throw errors, Web Awesome UI works
2. **Wails3 Development**: Use `wails3 dev` to run with Go backend
3. **Production Build**: `wails3 build` creates native executable with embedded frontend

## Next Steps (Not Yet Implemented)

1. Create Go backend services matching the 11 IPC service interfaces
2. Register services in Wails3 main.go
3. Generate bindings with `wails3 generate bindings`
4. Update index.html to include `/wails/runtime.js`
5. Create Angular wrapper services that consume generated bindings
6. Replace IPC stub imports with new wrapper services throughout pages
7. Test in Wails3 dev mode
8. Build native executables

## References

- Wails3 Documentation: https://wails.io/docs/
- Example: `/libs/electron-replacment-api/examples/dialogs-basic/`
- Example: `/libs/electron-replacment-api/examples/custom-protocol-example/`
- Auto-generated bindings format: See `examples/*/frontend/bindings/`

---

**Status**: Architecture prepared for Wails3 integration. Backend Go services not yet implemented.
