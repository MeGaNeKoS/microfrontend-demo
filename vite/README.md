# MicroShop — E-Commerce Microfrontend Platform

A proper e-commerce application built with **Vite + Module Federation**, demonstrating real microfrontend patterns.

## Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        SHELL (:5000)                            │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │  Header:  [MicroShop]          [MiniCart 🛒3] [👤 Alice ▼] │ │
│  └────────────────────────────────────────────────────────────┘ │
│  ┌──────────┐  ┌──────────────────────────────────────────────┐ │
│  │ Sidebar  │  │  Main Content                                │ │
│  │          │  │                                              │ │
│  │ 🏠 Home  │  │  Loaded dynamically from remote services     │ │
│  │ 📦 Prods │  │  via Module Federation                       │ │
│  │ 🛒 Cart  │  │                                              │ │
│  │          │  │  #products → productService/ProductCatalog    │ │
│  │ (auto-   │  │  #product/3 → productService/ProductDetail   │ │
│  │ built    │  │  #cart → cartService/CartPage                 │ │
│  │ from     │  │  #login → authService/LoginForm              │ │
│  │ remote   │  │                                              │ │
│  │ manifests│  │                                              │ │
│  │)         │  │                                              │ │
│  └──────────┘  └──────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
        ▲ imports remoteEntry.js from each service
        │
   ┌────┴──────────┬──────────────────┬─────────────────┐
   │               │                  │                 │
   ▼               ▼                  ▼                 ▼
┌──────────┐  ┌───────────┐  ┌──────────────┐  ┌────────────┐
│  shared  │  │ auth-svc  │  │ product-svc  │  │ cart-svc   │
│ (npm pkg)│  │ (:5001)   │  │ (:5002)      │  │ (:5003)    │
│          │  │           │  │              │  │            │
│ EventBus │  │ LoginForm │  │ ProductList  │  │ CartPage   │
│ Types    │  │ UserMenu  │  │ ProductDetail│  │ MiniCart    │
│ AuthStore│  │ manifest  │  │ manifest     │  │ manifest   │
└──────────┘  └───────────┘  └──────────────┘  └────────────┘
```

## Key Patterns Demonstrated

### 1. Manifest Auto-Registration
Each remote exports a `manifest` describing its routes and header widgets.
The shell discovers them at startup and builds navigation dynamically.

### 2. Auth State Sharing
Auth state lives on `window.__mfe_auth_user__` so all independently-bundled
services can read it. Changes are broadcast via EventBus events.

### 3. EventBus (Typed Pub/Sub)
Cross-microfrontend communication uses typed CustomEvents on `window`.
Products dispatches `cart:add`, Cart listens. Auth dispatches `auth:login`, everyone listens.

### 4. mount/unmount Component API
Every exposed component follows `mount(container) / unmount()`.
The shell calls `unmount()` on navigation to prevent memory leaks.

### 5. Header Widget Composition
MiniCart (from cart-service) and UserMenu (from auth-service) both live
in the shell's header — composed from different teams' remotes.

## How to Run

### Prerequisites
- Node.js 18+

### Install all dependencies
```bash
cd vite-ecommerce
for dir in shared auth-service product-service cart-service shell; do
  cd $dir && npm install && cd ..
done
```

### Build and preview remotes (3 terminals)
```bash
# Terminal 1
cd auth-service && npm run build && npm run preview

# Terminal 2
cd product-service && npm run build && npm run preview

# Terminal 3
cd cart-service && npm run build && npm run preview
```

### Build and preview host (Terminal 4)
```bash
cd shell && npm run build && npm run preview
```

### Open
Navigate to http://localhost:5000

## Services

| Service | Port | Exposes | Role |
|---------|------|---------|------|
| shared | — | Types, EventBus, AuthStore | Local npm package (no server) |
| auth-service | 5001 | LoginForm, UserMenu | Authentication UI |
| product-service | 5002 | ProductCatalog, ProductDetail | Product browsing |
| cart-service | 5003 | CartPage, MiniCart | Shopping cart |
| shell | 5000 | — | Host/orchestrator |
