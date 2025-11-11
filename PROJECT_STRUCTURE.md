# Project Structure

This document describes the architecture and organization of the Solana DeFi DApp project.

## 📁 Directory Structure

```
solana-defi-dapp/
├── public/                     # Static assets
│   ├── favicon.ico
│   └── index.html
├── src/                        # Source code
│   ├── components/             # Reusable UI components
│   │   ├── ui/                # Basic UI components
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Modal.tsx
│   │   │   └── index.ts
│   │   ├── forms/             # Form components
│   │   │   ├── PaymentForm.tsx
│   │   │   ├── LoanForm.tsx
│   │   │   └── index.ts
│   │   ├── layout/            # Layout components
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── Navigation.tsx
│   │   │   └── index.ts
│   │   ├── WalletProvider.tsx # Solana wallet integration
│   │   └── index.ts
│   ├── pages/                 # Page components
│   │   ├── LandingPage.tsx    # Professional landing page
│   │   ├── Dashboard.tsx      # User dashboard
│   │   ├── CrossBorderPayment.tsx
│   │   ├── MicroLending.tsx
│   │   ├── StablecoinWallet.tsx
│   │   ├── YieldTools.tsx
│   │   └── index.ts
│   ├── hooks/                 # Custom React hooks
│   │   ├── useWallet.ts
│   │   ├── usePayment.ts
│   │   ├── useLending.ts
│   │   └── index.ts
│   ├── services/              # API and blockchain services
│   │   ├── solana/            # Solana-specific services
│   │   │   ├── wallet.ts
│   │   │   ├── transactions.ts
│   │   │   └── contracts.ts
│   │   ├── api/               # REST API services
│   │   │   ├── payments.ts
│   │   │   ├── lending.ts
│   │   │   └── rates.ts
│   │   └── index.ts
│   ├── utils/                 # Utility functions
│   │   ├── formatting.ts
│   │   ├── validation.ts
│   │   ├── constants.ts
│   │   └── index.ts
│   ├── types/                 # TypeScript type definitions
│   │   ├── wallet.ts
│   │   ├── payments.ts
│   │   ├── lending.ts
│   │   └── index.ts
│   ├── constants/             # App constants
│   │   ├── config.ts
│   │   ├── currencies.ts
│   │   ├── corridors.ts
│   │   └── index.ts
│   ├── lib/                   # Third-party library configurations
│   │   ├── solana.ts
│   │   └── supabase.ts
│   ├── locales/               # Internationalization
│   │   ├── en.json
│   │   ├── es.json
│   │   ├── pt.json
│   │   └── sw.json
│   ├── App.tsx                # Main app component
│   ├── main.tsx               # App entry point
│   └── index.css              # Global styles
├── docs/                      # Documentation
│   ├── architecture/
│   ├── api/
│   ├── deployment/
│   └── user-guide/
├── tests/                     # Test files
│   ├── components/
│   ├── pages/
│   ├── services/
│   └── utils/
├── .github/                   # GitHub configuration
│   ├── ISSUE_TEMPLATE/
│   ├── pull_request_template.md
│   └── workflows/
├── scripts/                   # Build and deployment scripts
│   ├── build.sh
│   ├── deploy.sh
│   └── setup.sh
├── design/                    # Design assets
│   ├── wireframes/
│   ├── mockups/
│   └── assets/
├── programs/                  # Solana smart contracts (future)
│   ├── payment-routing/
│   ├── lending-protocol/
│   └── stablecoin-management/
├── docker/                    # Docker configuration
│   ├── Dockerfile
│   ├── docker-compose.yml
│   └── .dockerignore
├── .gitignore
├── .env.example
├── .env.local
├── LICENSE
├── README.md
├── CONTRIBUTING.md
├── CODE_OF_CONDUCT.md
├── package.json
├── pnpm-lock.yaml
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
└── eslint.config.js
```

## 🏗️ Architecture Overview

### Frontend Architecture

The application follows a **component-based architecture** with clear separation of concerns:

#### 1. **Presentation Layer** (Pages & Components)
- **Pages**: Full-screen views for each major feature
- **Components**: Reusable UI elements
- **Layout**: Shared layout elements (header, footer, navigation)

#### 2. **State Management**
- **React Hooks**: Local component state
- **Context API**: Shared state across components
- **Custom Hooks**: Business logic abstraction

#### 3. **Service Layer**
- **Blockchain Services**: Solana integration
- **API Services**: RESTful API calls
- **Utility Functions**: Helper functions and formatting

#### 4. **Configuration Layer**
- **Constants**: App configuration and enumerations
- **Types**: TypeScript type definitions
- **Environment**: Environment-specific settings

### Data Flow

```
User Interaction
       ↓
Component/Page
       ↓
Custom Hook
       ↓
Service Layer
       ↓
Solana Blockchain / API
       ↓
State Update
       ↓
Component Re-render
```

## 📦 Key Components

### 1. Landing Page (`src/pages/LandingPage.tsx`)
- **Purpose**: Professional marketing page
- **Features**: Hero section, services overview, benefits, call-to-action
- **Lines of Code**: ~343
- **Dependencies**: Marketing content, service data

### 2. Dashboard (`src/pages/Dashboard.tsx`)
- **Purpose**: User's main financial overview
- **Features**: Balance display, quick actions, activity feed, portfolio analytics
- **Lines of Code**: ~203
- **Dependencies**: Wallet data, transaction history, user profile

### 3. Cross-Border Payment (`src/pages/CrossBorderPayment.tsx`)
- **Purpose**: Multi-step payment interface
- **Features**: 100+ corridors, real-time FX, multiple methods
- **Lines of Code**: ~337
- **Dependencies**: Corridor data, FX rates, payment providers

### 4. Micro-Lending (`src/pages/MicroLending.tsx`)
- **Purpose**: Alternative credit scoring and lending
- **Features**: Credit profiles, loan calculator, group lending
- **Lines of Code**: ~312
- **Dependencies**: Credit data, loan products, risk assessment

### 5. Stablecoin Wallet (`src/pages/StablecoinWallet.tsx`)
- **Purpose**: Multi-currency wallet with conversion
- **Features**: NGN/USDC/USDT/SOL support, social recovery
- **Lines of Code**: ~421
- **Dependencies**: Wallet adapters, conversion rates, security features

### 6. Yield Tools (`src/pages/YieldTools.tsx`)
- **Purpose**: Investment and yield generation
- **Features**: Three risk strategies, portfolio tracking, projections
- **Lines of Code**: ~340
- **Dependencies**: DeFi protocols, yield data, investment products

## 🔧 Configuration Files

### Core Configuration
- **`vite.config.ts`**: Vite build configuration
- **`tailwind.config.js`**: Tailwind CSS configuration
- **`tsconfig.json`**: TypeScript configuration
- **`eslint.config.js`**: ESLint configuration

### Package Management
- **`package.json`**: Dependencies and scripts
- **`pnpm-lock.yaml`**: Locked dependency versions
- **`.env.example`**: Environment variables template

### Development Tools
- **`.vscode/settings.json`**: VS Code workspace settings
- **`.vscode/extensions.json`**: Recommended extensions

## 🌍 Internationalization

### Supported Languages
- **English** (default): `src/locales/en.json`
- **Spanish**: `src/locales/es.json`
- **Portuguese**: `src/locales/pt.json`
- **Swahili**: `src/locales/sw.json`

### Adding New Languages
1. Create new locale file: `src/locales/{lang}.json`
2. Add to `src/constants/locales.ts`
3. Update language selector component
4. Add RTL support if needed

## 🧪 Testing Structure

### Test Organization
```
tests/
├── components/           # Component tests
│   ├── Button.test.tsx
│   └── PaymentForm.test.tsx
├── pages/               # Page tests
│   ├── Dashboard.test.tsx
│   └── LandingPage.test.tsx
├── services/            # Service tests
│   ├── wallet.test.ts
│   └── payments.test.ts
├── utils/               # Utility tests
│   ├── formatting.test.ts
│   └── validation.test.ts
└── setup.ts             # Test setup
```

### Testing Tools
- **Jest**: Unit testing framework
- **React Testing Library**: Component testing
- **Cypress**: End-to-end testing
- **MSW**: API mocking

## 🚀 Build & Deployment

### Build Process
1. **Development**: `pnpm dev` (hot reload, source maps)
2. **Build**: `pnpm build` (optimized production build)
3. **Preview**: `pnpm preview` (preview production build)

### Deployment Targets
- **Vercel**: Recommended for React apps
- **Netlify**: Alternative hosting option
- **Docker**: Containerized deployment
- **Traditional Hosting**: Static file hosting

### Build Configuration
- **Vite**: Fast build tool with hot module replacement
- **Code Splitting**: Automatic code splitting for better performance
- **Tree Shaking**: Remove unused code from bundles
- **Asset Optimization**: Image and font optimization

## 🔐 Security Architecture

### Wallet Security
- **Multi-wallet support**: Phantom, Solflare, etc.
- **Secure key management**: Hardware wallet support
- **Transaction signing**: User-controlled signing

### Data Protection
- **No private keys stored**: Browser-based only
- **Encrypted communication**: HTTPS everywhere
- **Input validation**: Client and server-side validation
- **XSS protection**: React's built-in protections

### Compliance
- **KYC/AML integration**: Ready for compliance providers
- **Transaction limits**: Tiered verification system
- **Audit trail**: Complete transaction history
- **Regulatory reporting**: Automated compliance reporting

## 📊 Performance Optimization

### Frontend Performance
- **Code splitting**: Route-based code splitting
- **Lazy loading**: Component-level lazy loading
- **Image optimization**: WebP format, responsive images
- **Caching**: Service worker caching

### Blockchain Performance
- **Efficient queries**: Minimize blockchain calls
- **Batching**: Batch multiple transactions
- **Caching**: Cache blockchain state
- **Optimistic updates**: Update UI before confirmation

## 🔄 Development Workflow

### Code Organization Principles

1. **Single Responsibility**: Each component has one clear purpose
2. **Composition over Inheritance**: Use composition for code reuse
3. **Separation of Concerns**: Separate UI, logic, and data
4. **DRY (Don't Repeat Yourself)**: Extract common patterns
5. **Consistent Naming**: Follow naming conventions

### File Naming Conventions

- **Components**: PascalCase (`Button.tsx`, `PaymentForm.tsx`)
- **Hooks**: camelCase with "use" prefix (`useWallet.ts`)
- **Utilities**: camelCase (`formatCurrency.ts`)
- **Types**: PascalCase (`PaymentType.ts`)
- **Constants**: UPPER_SNAKE_CASE (`API_ENDPOINTS.ts`)

### Import/Export Conventions

```typescript
// index.ts files for clean imports
export { Button } from './ui/Button';
export { PaymentForm } from './forms/PaymentForm';

// Named imports preferred
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui';

// Barrel imports for cleaner code
import { Button, Input, Card } from '@/components/ui';
```

## 📈 Scalability Considerations

### Component Scalability
- **Atomic Design**: Reusable component hierarchy
- **Composition**: Build complex UIs from simple components
- **Props Interface**: Clear, typed component interfaces

### Code Scalability
- **Modular Structure**: Easy to add new features
- **Service Abstraction**: Abstract external dependencies
- **Configuration-Driven**: Environment-based configuration

### Feature Scalability
- **Plugin Architecture**: Easy to add new financial services
- **Micro-frontend Ready**: Can be split into smaller apps
- **API Versioning**: Backward compatible API design

## 🚧 Future Architecture

### Planned Additions
- **Smart Contracts**: On-chain program integration
- **Backend Services**: Node.js/Express API server
- **Database**: PostgreSQL for user data
- **Real-time Updates**: WebSocket integration
- **Mobile App**: React Native version

### Migration Path
- **Phase 1**: Frontend with mock data ✅
- **Phase 2**: Frontend with real APIs 🔄
- **Phase 3**: Smart contract integration
- **Phase 4**: Full-stack application
- **Phase 5**: Mobile applications

## 📚 Additional Resources

- [Contributing Guidelines](CONTRIBUTING.md)
- [API Documentation](docs/api/)
- [Deployment Guide](docs/deployment/)
- [Security Guide](docs/security/)
- [User Guide](docs/user-guide/)

---

**Remember**: This structure is designed to support our mission of financial inclusion. Every architectural decision should consider accessibility, performance for low-end devices, and ease of use for users with limited technical literacy.
