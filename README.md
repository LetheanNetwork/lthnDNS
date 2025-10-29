# lthnDNS Web (Angular + Web Awesome)

This is a browser-based clone of the Bob Wallet UI rebuilt with Angular and Web Awesome web components. It mirrors the old Electron app’s navigation and major screens and replaces native/Electron features with web-standard APIs and clearly documented stubs.

## Highlights
- Angular app under `/new` with routing and standalone components
- Web Awesome (Font Awesome’s new web components) for UI: custom elements, animations, and interactions
- Replaced Electron/IPC and native APIs with web-friendly services:
  - File pickers: File System Access API and `<input type="file">` fallback
  - Clipboard: `navigator.clipboard` with fallback
  - Notifications: Web Notifications API
  - Hardware wallet: WebHID/WebUSB placeholders
  - IPC facade: stub classes that mirror old Electron IPC methods and throw `NotImplementedError`

## Structure
```
/new
  ├─ angular.json
  ├─ package.json
  ├─ tsconfig*.json
  └─ src
     ├─ index.html                 # Loads Web Awesome CSS/ESM components
     ├─ main.ts                    # Standalone Angular bootstrap
     ├─ styles.css
     ├─ app
     │  ├─ app.component.ts        # Shell with header/nav/footer using <wa-page>
     │  ├─ app.routes.ts           # Routes for Home, SearchTLD, Onboarding, Settings, DomainManager, Exchange
     │  ├─ custom-elements.module.ts# Enables CUSTOM_ELEMENTS_SCHEMA
     │  ├─ pages
     │  │  ├─ home/home.page.ts
     │  │  ├─ search-tld/search-tld.page.ts
     │  │  ├─ onboarding/onboarding.page.ts
     │  │  ├─ settings/settings.page.ts
     │  │  ├─ domain-manager/domain-manager.page.ts
     │  │  └─ exchange/exchange.page.ts
     │  └─ services
     │     ├─ file-dialog.service.ts
     │     ├─ clipboard.service.ts
     │     ├─ notifications.service.ts
     │     ├─ storage.service.ts
     │     ├─ hardware-wallet.service.ts
     │     └─ ipc/stubs.ts         # Stubbed IPC facade, see mapping below
     └─ assets (created at build time)
```

Web Awesome assets are mapped from `../libs/web-awesome/dist` into the app at `assets/web-awesome` via `angular.json`.

## Install & Run
Node 18+ recommended.

```
cd new
npm i
npm start
```

Then open http://localhost:4300

To build:
```
npm run build
```
Output goes to `dist/lthn-dns-web/`.

## Web Awesome Integration
- Styles loaded via:
  - `assets/web-awesome/styles/webawesome.css`
  - `assets/web-awesome/styles/themes/shoelace.css`
- Components loaded as ESM via `<script type="module">` tags in `src/index.html`, e.g.:
  - `assets/web-awesome/components/page/page.js`
  - `assets/web-awesome/components/button/button.js`
  - `assets/web-awesome/components/input/input.js`
  - `assets/web-awesome/components/callout/callout.js`
  - `assets/web-awesome/components/tab-group/tab-group.js`, `tab.js`, `tab-panel.js`
  - Additional components can be added on demand the same way
- Angular is configured to accept custom elements (`CUSTOM_ELEMENTS_SCHEMA`).

## Electron/IPC → Web Stubs Mapping
Old Electron services and method names are preserved in `src/app/services/ipc/stubs.ts`. Each method throws a `NotImplementedError` to make missing integrations visible. Replace these with real implementations when wiring a native wrapper or compatible backend.

- Node
  - start, stop, reset, generateToAddress, getAPIKey, getNoDns, getSpvMode, getInfo, getNameInfo, getTXByAddresses, getNameByHash, getBlockByHeight, getTx, broadcastRawTx, sendRawAirdrop, getFees, getAverageBlockTime, getMTP, getCoin, verifyMessageWithName, setNodeDir, setAPIKey, setNoDns, setSpvMode, getDir, getHNSPrice, testCustomRPCClient, getDNSSECProof, sendRawClaim
- Wallet
  - start, getAPIKey, setAPIKey, getWalletInfo, getAccountInfo, getCoin, getTX, getNames, createNewWallet, importSeed, generateReceivingAddress, getAuctionInfo, getTransactionHistory, getPendingTransactions, getBids, getBlind, getMasterHDKey, hasAddress, setPassphrase, revealSeed, estimateTxFee, estimateMaxSend, removeWalletById, updateAccountDepth, findNonce, findNonceCancel, encryptWallet, backup, rescan, deepClean, reset, sendOpen, sendBid, sendRegister, sendUpdate, sendReveal, sendRedeem, sendRenewal, sendRevealAll, sendRedeemAll, sendRegisterAll, signMessageWithName, transferMany, finalizeAll, finalizeMany, renewAll, renewMany, sendTransfer, cancelTransfer, finalizeTransfer, finalizeWithPayment, claimPaidTransfer, revokeName, send, lock, unlock, isLocked, addSharedKey, removeSharedKey, getNonce, importNonce, zap, importName, rpcGetWalletInfo, loadTransaction, listWallets, getStats, isReady, createClaim, sendClaim
- Setting
  - getExplorer, setExplorer, getLocale, setLocale, getCustomLocale, setCustomLocale, getLatestRelease
- Ledger
  - getXPub, getAppVersion
- DB
  - open, close, put, get, del, getUserDir
- Analytics
  - setOptIn, getOptIn, track, screenView
- Connections
  - getConnection, setConnection, setConnectionType, getCustomRPC
- Shakedex
  - fulfillSwap, getFulfillments, finalizeSwap, transferLock, transferCancel, getListings, finalizeLock, finalizeCancel, launchAuction, downloadProofs, restoreOneListing, restoreOneFill, getExchangeAuctions, listAuction, getFeeInfo, getBestBid
- Claim
  - airdropGenerateProofs
- Logger
  - info, warn, error, log, download
- Hip2
  - getPort, setPort, fetchAddress, setServers

## Native/Electron Feature Replacements
- File selection and saving
  - Uses File System Access API when available (`showOpenFilePicker`, `showSaveFilePicker`, `showDirectoryPicker`), with graceful fallbacks to `<input type="file">` and download links
  - See `file-dialog.service.ts`
- Clipboard
  - Uses `navigator.clipboard` with a textarea fallback; see `clipboard.service.ts`
- Notifications
  - Uses Web Notifications API; see `notifications.service.ts`
- Hardware Wallets
  - Placeholder integration points for WebHID/WebUSB exist in `hardware-wallet.service.ts`

## Pages
- Home: quick links and status tabs
- Search TLD: simple search flow demonstrating forms and feedback
- Onboarding: placeholder tabs for create/import/ledger
- Settings: general, storage (file/directory pickers), advanced
- Domain Manager: placeholder tabs (owned/bids/watching)
- Exchange: placeholder actions

## Wails3 Integration (Native Desktop Wrapper)

This Angular app is prepared for **Wails3** integration as a native desktop application. Wails3 provides a Go backend with a webview frontend, replacing Electron with a more lightweight and performant solution.

### Architecture

**Current State**: Web-only app with stub services
**Future State**: Wails3 desktop app with Go backend services

### Key Changes for Wails3

1. **Backend**: Create Go services (NodeService, WalletService, etc.) with exported methods
2. **Bindings**: Wails3 auto-generates TypeScript bindings from Go services → `bindings/` directory
3. **Runtime**: Uncomment `<script src="/wails/runtime.js">` in `index.html`
4. **Services**: Import generated bindings instead of stubs: `import { GetInfo } from '../bindings/.../nodeservice'`

### Documentation

- **Complete Guide**: See `WAILS3_INTEGRATION.md` for detailed architecture, examples, and integration steps
- **Bindings Directory**: See `bindings/README.md` for auto-generated binding structure
- **Service Stubs**: See comments in `src/app/services/ipc/stubs.ts` for migration patterns

### Service Mapping

All 11 IPC stub services (Node, Wallet, Setting, Ledger, DB, Analytics, Connections, Shakedex, Claim, Logger, Hip2) with ~150 methods will map to Go backend services with auto-generated TypeScript bindings.

File operations (`file-dialog.service.ts`) will use Wails3's native `application.OpenFileDialog()` / `SaveFileDialog()` APIs instead of web File System Access API.

### References

- Wails3 examples: `/libs/electron-replacment-api/examples/`
- Example patterns: `dialogs-basic/`, `custom-protocol-example/`, `drag-n-drop/`

## Next Steps
- **For Wails3**: Implement Go backend services, generate bindings, integrate with Angular services
- Port business logic from `/old` React pages to Angular services/components progressively
- Wire actual Handshake node/wallet RPC where applicable
- Add state management if needed (e.g., NgRx, signals)

## Notes
- Web Awesome handles UI/UX; Angular is used primarily for routing and light interactivity
- The build targets standard web browsers; no Electron-specific code remains
