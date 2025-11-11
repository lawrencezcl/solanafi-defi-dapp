# Quick Start Guide for Developers

Get up and running with the Solana DeFi DApp in under 15 minutes!

## 🎯 What You'll Build

By the end of this guide, you'll have:
- A working development environment
- The full Solana DeFi DApp running locally
- Understanding of the project structure
- Knowledge of how to make your first contribution

## ⚡ Quick Setup (5 minutes)

### Prerequisites Check

```bash
# Check Node.js version (need 18+)
node --version

# Check pnpm (recommended package manager)
pnpm --version
# If not installed: npm install -g pnpm

# Check Git
git --version
```

### 1. Clone the Repository

```bash
# Clone your fork (replace with your username)
git clone https://github.com/YOUR_USERNAME/solana-defi-dapp.git
cd solana-defi-dapp

# Add upstream remote
git remote add upstream https://github.com/original-repo/solana-defi-dapp.git
```

### 2. Install Dependencies

```bash
# Install all dependencies
pnpm install

# This installs:
# - React 18.3.1
# - TypeScript 5.6.3
# - Vite 6.2.6
# - Tailwind CSS 3.4.16
# - Solana packages
```

### 3. Start Development Server

```bash
# Start the dev server
pnpm dev

# Open http://localhost:5173
```

🎉 **You're now running the Solana DeFi DApp locally!**

## 🛠️ Development Environment (10 minutes)

### Recommended VS Code Setup

Install these extensions:

```json
{
  "recommendations": [
    "bradlc.vscode-tailwindcss",      // Tailwind CSS IntelliSense
    "esbenp.prettier-vscode",         // Code formatting
    "dbaeumer.vscode-eslint",         // ESLint integration
    "ms-vscode.vscode-typescript-next", // TypeScript support
    "solana.solana"                    // Solana development
  ]
}
```

### Environment Configuration

Create `.env.local` in the project root:

```env
# Solana Configuration
VITE_SOLANA_NETWORK=devnet
VITE_SOLANA_RPC_URL=https://api.devnet.solana.com

# Feature Flags
VITE_ENABLE_CROSS_BORDER_PAYMENTS=true
VITE_ENABLE_MICRO_LENDING=true
VITE_ENABLE_STABLECOIN_WALLET=true
VITE_ENABLE_YIELD_TOOLS=true

# Development
VITE_APP_ENV=development
VITE_DEBUG_MODE=true
```

### Test Your Setup

```bash
# Run all checks
pnpm type-check    # TypeScript compilation
pnpm lint         # Code quality
pnpm test         # Run tests
pnpm build        # Production build
```

## 📚 Understanding the Code

### Project Overview

```
src/
├── pages/          # Main application pages
│   ├── LandingPage.tsx     # Marketing page (343 lines)
│   ├── Dashboard.tsx       # User dashboard (203 lines)
│   └── ...                 # Other pages
├── components/     # Reusable UI components
├── services/       # Blockchain and API services
├── hooks/          # Custom React hooks
└── utils/          # Helper functions
```

### Key Files to Know

| File | Purpose | Lines |
|------|---------|-------|
| `src/App.tsx` | Main app component | 27 |
| `src/components/WalletProvider.tsx` | Solana wallet integration | 40 |
| `src/pages/Dashboard.tsx` | User dashboard | 203 |
| `src/pages/CrossBorderPayment.tsx` | Payment system | 337 |
| `src/pages/StablecoinWallet.tsx` | Wallet features | 421 |

## 🚀 Your First Contribution

### Find a Good First Issue

1. Visit the [GitHub Issues](https://github.com/your-repo/issues)
2. Look for labels: `good-first-issue`, `help-wanted`
3. Comment "I'd like to work on this" on an issue

### Make Your First Change

Let's fix a simple bug or add a small feature:

```bash
# Create a feature branch
git checkout -b feature/add-welcome-message

# Make your changes
# For example, add a welcome message to Dashboard.tsx
```

Example change in `src/pages/Dashboard.tsx`:

```tsx
// Add this after the header
<div className="bg-blue-50 p-4 rounded-lg mb-6">
  <h3 className="text-lg font-semibold text-blue-900">
    Welcome to Your DeFi Dashboard! 🎉
  </h3>
  <p className="text-blue-700">
    Start your financial inclusion journey today.
  </p>
</div>
```

### Test Your Changes

```bash
# Check your changes in the browser
pnpm dev

# Run tests
pnpm test

# Check code quality
pnpm lint

# Type check
pnpm type-check
```

### Submit Your PR

```bash
# Add and commit your changes
git add .
git commit -m "feat: add welcome message to dashboard"

# Push to your fork
git push origin feature/add-welcome-message

# Create a pull request on GitHub
# Use the provided PR template
```

## 🎨 Common Development Tasks

### Adding a New Page

1. **Create the component**:
```tsx
// src/pages/NewFeature.tsx
import React from 'react';

export const NewFeature: React.FC = () => {
  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">New Feature</h1>
      {/* Your content here */}
    </div>
  );
};
```

2. **Add to routing** (in `src/App.tsx`):
```tsx
import { NewFeature } from './pages/NewFeature';

// Add to your routes
<Route path="/new-feature" element={<NewFeature />} />
```

3. **Add to navigation** (in `src/components/Navigation.tsx`):
```tsx
<NavLink to="/new-feature">New Feature</NavLink>
```

### Adding a Custom Hook

```tsx
// src/hooks/usePayment.ts
import { useState } from 'react';

interface PaymentData {
  amount: number;
  recipient: string;
  currency: string;
}

export const usePayment = () => {
  const [payment, setPayment] = useState<PaymentData | null>(null);

  const processPayment = async (data: PaymentData) => {
    // Payment logic here
    setPayment(data);
  };

  return { payment, processPayment };
};
```

### Adding Utility Functions

```tsx
// src/utils/formatting.ts
export const formatCurrency = (amount: number, currency: string): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency,
  }).format(amount);
};

export const formatPercentage = (value: number): string => {
  return `${(value * 100).toFixed(1)}%`;
};
```

## 🧪 Testing Your Changes

### Unit Tests

Write tests for your components:

```tsx
// src/components/__tests__/Button.test.tsx
import { render, screen } from '@testing-library/react';
import { Button } from '../Button';

test('renders button with text', () => {
  render(<Button>Click me</Button>);
  expect(screen.getByText('Click me')).toBeInTheDocument();
});
```

Run tests:
```bash
pnpm test              # Run all tests
pnpm test --watch      # Run tests in watch mode
pnpm test --coverage   # Run with coverage
```

### Manual Testing Checklist

For UI changes, test:
- [ ] Desktop browser (Chrome, Firefox, Safari)
- [ ] Mobile responsive (360px, 768px, 1024px+)
- [ ] Wallet connection (Phantom, Solflare)
- [ ] Form submissions
- [ ] Error states
- [ ] Loading states

## 🐛 Debugging Common Issues

### Issue: "Module not found"

```bash
# Clear node_modules and reinstall
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

### Issue: TypeScript errors

```bash
# Check TypeScript configuration
pnpm type-check

# Fix type issues in your code
# Use proper types from existing interfaces
```

### Issue: Wallet connection problems

1. Check network is set to `devnet`
2. Ensure wallet is installed (Phantom/Solflare)
3. Check browser console for errors
4. Restart development server

### Issue: Build errors

```bash
# Check for linting errors
pnpm lint

# Fix formatting
pnpm lint --fix

# Check build locally
pnpm build
```

## 📱 Mobile Development

### Testing on Mobile

```bash
# Start dev server
pnpm dev --host

# Access from mobile device
# Use your local IP: http://192.168.1.100:5173
```

### Mobile-Specific Development

```tsx
// Add responsive classes
<div className="
  p-4           // Mobile padding
  md:p-6        // Tablet padding
  lg:p-8        // Desktop padding
">
  <h1 className="
    text-lg      // Mobile text
    md:text-xl   // Tablet text
    lg:text-2xl  // Desktop text
  ">
    Responsive Heading
  </h1>
</div>
```

## 🔗 Useful Commands

### Development
```bash
pnpm dev              # Start dev server
pnpm dev --open       # Open browser automatically
pnpm dev --host       # Allow network access

pnpm type-check       # Check TypeScript
pnpm lint            # Check code quality
pnpm lint --fix      # Fix auto-fixable issues
```

### Testing
```bash
pnpm test             # Run tests
pnpm test --watch     # Watch mode
pnpm test --coverage  # Coverage report

# E2E tests (if configured)
pnpm test:e2e
```

### Building
```bash
pnpm build            # Production build
pnpm preview          # Preview build
pnpm analyze          # Bundle analyzer
```

### Utility
```bash
pnpm clean            # Clean build files
pnpm deps:update      # Update dependencies
pnpm security:audit   # Security audit
```

## 🌍 Understanding Financial Inclusion

### Our Mission
This project serves **1.7 billion underbanked people** worldwide by providing:
- Low-cost cross-border payments
- Alternative credit scoring
- Inflation protection through stablecoins
- Accessible investment tools

### Key User Stories
```
As a migrant worker in Kenya
I want to send money to my family in Nigeria
So that I can support them with low fees and fast transfers

As a small business owner in Ghana
I want to access micro-loans
So that I can grow my business with alternative credit scoring

As a student in India
I want to save in stablecoins
So that I can protect my money from inflation
```

## 💡 Pro Tips

### Code Quality
- **Use TypeScript**: Always define proper types
- **Follow naming conventions**: PascalCase for components, camelCase for functions
- **Keep components small**: One component, one responsibility
- **Write tests**: Tests catch bugs and document behavior

### Performance
- **Optimize images**: Use WebP format, proper sizing
- **Lazy load components**: Use React.lazy() for large components
- **Minimize re-renders**: Use useMemo, useCallback when needed
- **Monitor bundle size**: Check pnpm build output

### Accessibility
- **Semantic HTML**: Use proper heading hierarchy
- **Keyboard navigation**: Ensure all interactions work with keyboard
- **Color contrast**: Meet WCAG AA standards
- **Screen readers**: Add proper ARIA labels

### Development Workflow
- **Small PRs**: Easier to review and merge
- **Descriptive commits**: Use conventional commit format
- **Test locally**: Always test before pushing
- **Update docs**: Keep README and code comments current

## 🚀 Next Steps

### Week 1: Foundation
- [x] Set up development environment
- [x] Make first contribution
- [ ] Learn the codebase structure
- [ ] Contribute to documentation

### Week 2: Feature Development
- [ ] Pick a larger feature to work on
- [ ] Learn Solana development
- [ ] Add tests for your features
- [ ] Get code reviews

### Week 3: Advanced Topics
- [ ] Smart contract integration
- [ ] Performance optimization
- [ ] Accessibility improvements
- [ ] Internationalization

### Month 1: Community Member
- [ ] Regular contributions
- [ ] Help new contributors
- [ ] Share knowledge in discussions
- [ ] Participate in community calls

## 🆘 Getting Help

### Documentation
- [README.md](../README.md) - Project overview
- [CONTRIBUTING.md](../CONTRIBUTING.md) - Detailed contribution guide
- [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md) - Architecture deep-dive

### Community
- **GitHub Issues**: Bug reports and feature requests
- **GitHub Discussions**: General questions and ideas
- **Discord**: Real-time chat and support
- **Telegram**: Community updates

### When You Need Help
1. **Check documentation** first
2. **Search existing issues** for similar problems
3. **Ask in GitHub Discussions**
4. **Join Discord** for real-time help
5. **Tag maintainers** for complex issues

## 🎉 Congratulations!

You've completed the Quick Start Guide! You now have:
- ✅ A working development environment
- ✅ Understanding of the project structure
- ✅ Knowledge of how to make contributions
- ✅ Access to the community and resources

**Ready to make a difference?** Start with our [good first issues](https://github.com/your-repo/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22) and help bring financial inclusion to 1.7 billion underbanked people worldwide!

---

**Remember**: Every contribution, no matter how small, helps us achieve our mission of global financial inclusion. Welcome to the team! 🚀
