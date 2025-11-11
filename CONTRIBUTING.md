# Contributing to Solana DeFi DApp

Thank you for your interest in contributing to the Solana DeFi DApp project! We welcome contributions from developers, designers, researchers, and anyone passionate about financial inclusion.

## 🌟 Our Mission

This project aims to provide financial services to 1.7 billion underbanked people worldwide through innovative DeFi solutions. Every contribution, no matter how small, helps us achieve this goal.

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Setup](#development-setup)
- [How to Contribute](#how-to-contribute)
- [Coding Guidelines](#coding-guidelines)
- [Testing Guidelines](#testing-guidelines)
- [Documentation](#documentation)
- [Pull Request Process](#pull-request-process)
- [Community](#community)
- [Recognition](#recognition)

## 🤝 Code of Conduct

Please read and follow our [Code of Conduct](CODE_OF_CONDUCT.md) to ensure a welcoming and inclusive environment for all contributors.

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+ 
- **pnpm** (recommended) or npm
- **Git** for version control
- **Solana development environment** (for blockchain features)
- **Text editor** with TypeScript support (VS Code recommended)

### Quick Setup

1. **Fork the repository**
   ```bash
   # Click "Fork" on GitHub, then clone your fork
   git clone https://github.com/YOUR_USERNAME/solana-defi-dapp.git
   cd solana-defi-dapp
   ```

2. **Add upstream remote**
   ```bash
   git remote add upstream https://github.com/original-repo/solana-defi-dapp.git
   ```

3. **Install dependencies**
   ```bash
   pnpm install
   ```

4. **Start development server**
   ```bash
   pnpm dev
   ```

5. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

## 💻 Development Setup

### Environment Configuration

Create `.env.local` in the project root:

```env
# Required for development
VITE_SOLANA_NETWORK=devnet
VITE_SOLANA_RPC_URL=https://api.devnet.solana.com

# Optional features
VITE_ENABLE_CROSS_BORDER_PAYMENTS=true
VITE_ENABLE_MICRO_LENDING=true
VITE_ENABLE_STABLECOIN_WALLET=true
VITE_ENABLE_YIELD_TOOLS=true
```

### Development Tools

We recommend installing these VS Code extensions:

```json
{
  "recommendations": [
    "bradlc.vscode-tailwindcss",
    "esbenp.prettier-vscode",
    "dbaeumer.vscode-eslint",
    "ms-vscode.vscode-typescript-next",
    "solana.solana"
  ]
}
```

## 🛠️ How to Contribute

### Types of Contributions

We're looking for contributions in several areas:

#### 🐛 Bug Fixes
- Fix UI/UX issues
- Resolve blockchain integration problems
- Improve error handling
- Optimize performance

#### ✨ New Features
- Add new payment corridors
- Implement additional wallet support
- Create new yield strategies
- Build agent network features

#### 📖 Documentation
- Improve code comments
- Create tutorials
- Translate documentation
- Update API references

#### 🎨 Design
- Improve UI/UX designs
- Create new components
- Enhance mobile experience
- Accessibility improvements

#### 🧪 Testing
- Write unit tests
- Create integration tests
- Add E2E test scenarios
- Performance testing

#### 🔍 Research
- Market analysis
- Regulatory compliance
- Technical architecture
- Security research

### Contribution Workflow

1. **Choose an issue**
   - Browse [open issues](https://github.com/your-repo/issues)
   - Comment on the issue to claim it
   - Wait for assignment or approval

2. **Create a branch**
   ```bash
   git checkout -b feature/issue-123-description
   # or
   git checkout -b fix/bug-description
   git checkout -b docs/update-readme
   ```

3. **Make your changes**
   - Follow our coding guidelines
   - Write tests for new features
   - Update documentation
   - Ensure all tests pass

4. **Commit your changes**
   ```bash
   git add .
   git commit -m "feat: add cross-border payment to Kenya corridor"
   ```

5. **Push and create PR**
   ```bash
   git push origin feature/your-feature-name
   ```
   Then create a pull request on GitHub.

## 📝 Coding Guidelines

### TypeScript

- Use TypeScript for all new code
- Define proper types and interfaces
- Avoid `any` types when possible
- Use strict mode enabled

```typescript
// ✅ Good
interface PaymentRequest {
  amount: number;
  recipient: string;
  currency: string;
  corridor: string;
}

// ❌ Bad
interface PaymentRequest {
  amount: any;
  recipient: any;
}
```

### React Components

- Use functional components with hooks
- Follow React best practices
- Use proper component naming (PascalCase)
- Implement proper prop types

```typescript
// ✅ Good
interface ButtonProps {
  onClick: () => void;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
  size?: 'sm' | 'md' | 'lg';
}

export const Button: React.FC<ButtonProps> = ({ 
  onClick, 
  children, 
  variant = 'primary' 
}) => {
  return (
    <button 
      className={`btn btn-${variant}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
};
```

### Styling

- Use Tailwind CSS for styling
- Follow mobile-first approach
- Ensure responsive design
- Use semantic class names

```tsx
// ✅ Good
<div className="flex flex-col md:flex-row items-center justify-between p-4 bg-white rounded-lg shadow-md">
  <h2 className="text-lg font-semibold text-gray-900 mb-2 md:mb-0">
    Cross-Border Payments
  </h2>
  <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500">
    Send Money
  </button>
</div>
```

### File Organization

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # Basic UI components (Button, Input, etc.)
│   ├── forms/          # Form components
│   └── layout/         # Layout components
├── pages/              # Page components
├── hooks/              # Custom React hooks
├── services/           # API and blockchain services
├── utils/              # Utility functions
├── types/              # TypeScript type definitions
└── constants/          # App constants
```

### Git Commit Messages

Use conventional commits format:

```
type(scope): description

[optional body]

[optional footer]
```

Types:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

Examples:
```bash
feat(payments): add support for Nigeria corridor
fix(wallet): resolve connection timeout issue
docs(readme): update installation instructions
style(components): format code with prettier
refactor(dashboard): simplify balance calculation
test(lending): add unit tests for credit scoring
chore(deps): update Solana web3.js to latest version
```

## 🧪 Testing Guidelines

### Unit Testing

- Write tests for all new components and functions
- Use Jest and React Testing Library
- Aim for >80% code coverage
- Test edge cases and error scenarios

```typescript
// Example test
import { render, screen, fireEvent } from '@testing-library/react';
import { Button } from '../Button';

describe('Button Component', () => {
  it('renders with correct text', () => {
    render(<Button onClick={() => {}}>Click me</Button>);
    expect(screen.getByText('Click me')).toBeInTheDocument();
  });

  it('calls onClick when clicked', () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>Click me</Button>);
    fireEvent.click(screen.getByText('Click me'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
```

### Integration Testing

- Test component interactions
- Test blockchain integration
- Test user workflows
- Use Cypress for E2E testing

### Running Tests

```bash
# Run all tests
pnpm test

# Run tests in watch mode
pnpm test:watch

# Run tests with coverage
pnpm test:coverage

# Run E2E tests
pnpm test:e2e
```

## 📚 Documentation

### Code Documentation

- Add JSDoc comments to complex functions
- Document component props and usage
- Include examples in documentation
- Update README for new features

```typescript
/**
 * Calculates the total cost including fees for a cross-border payment
 * @param amount - The amount to send
 * @param corridor - The payment corridor (e.g., "US-NG")
 * @param method - The payment method
 * @returns Object with amount, fee, and total
 */
export const calculatePaymentCost = (
  amount: number,
  corridor: string,
  method: PaymentMethod
): PaymentCost => {
  const fee = calculateFee(amount, corridor, method);
  return {
    amount,
    fee,
    total: amount + fee
  };
};
```

### API Documentation

- Document all public APIs
- Include request/response examples
- Document error scenarios
- Keep documentation up-to-date

### User Documentation

- Create user guides
- Add tutorials for common tasks
- Include screenshots and examples
- Translate to multiple languages

## 🔄 Pull Request Process

### Before Submitting

1. **Update your branch**
   ```bash
   git fetch upstream
   git rebase upstream/main
   ```

2. **Run tests and linting**
   ```bash
   pnpm test
   pnpm lint
   pnpm type-check
   pnpm build
   ```

3. **Update documentation**
   - Update README if needed
   - Add JSDoc comments
   - Update CHANGELOG.md

### PR Template

Use the provided PR template:

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update
- [ ] Performance improvement
- [ ] Code refactoring

## Testing
- [ ] Unit tests added/updated
- [ ] Integration tests added/updated
- [ ] Manual testing completed
- [ ] E2E tests added/updated

## Documentation
- [ ] Code comments added/updated
- [ ] README updated
- [ ] JSDoc comments updated

## Checklist
- [ ] Code follows project guidelines
- [ ] Self-review completed
- [ ] Code properly formatted
- [ ] No console.logs or debug code
- [ ] Environment variables documented
```

### Review Process

1. **Automated checks** must pass
2. **Code review** by maintainers
3. **Testing** on different browsers/devices
4. **Security review** for sensitive changes
5. **Documentation review** for completeness

### Merge Requirements

- All CI checks must pass
- At least one maintainer approval
- No unresolved comments
- Up-to-date with main branch
- Feature branch must be properly named

## 🌐 Community

### Communication Channels

- **GitHub Issues**: Bug reports and feature requests
- **GitHub Discussions**: General discussions and ideas
- **Discord**: Real-time chat and support
- **Telegram**: Community updates
- **Twitter**: Announcements and updates

### Community Guidelines

- Be respectful and inclusive
- Help newcomers get started
- Share knowledge and best practices
- Provide constructive feedback
- Follow the code of conduct

### Getting Help

1. **Check documentation** first
2. **Search existing issues**
3. **Ask in discussions**
4. **Join Discord for real-time help**
5. **Contact maintainers** for sensitive issues

## 🏆 Recognition

### Contributors

We maintain a [CONTRIBUTORS.md](CONTRIBUTORS.md) file to recognize all contributors. All contributors are:

- Listed in the contributors file
- Mentioned in release notes
- Recognized in annual reports
- Eligible for contributor swag

### Contribution Levels

- **🥉 Bronze**: 1-5 contributions
- **🥈 Silver**: 6-15 contributions
- **🥇 Gold**: 16-30 contributions
- **💎 Diamond**: 31+ contributions
- **⭐ Maintainer**: Project maintainer

### Special Recognition

- **Security Researchers**: For security findings
- **Documentation Champions**: For excellent documentation
- **Community Leaders**: For outstanding community work
- **Technical Innovators**: For significant technical contributions

## 📋 Issue Guidelines

### Bug Reports

Include:
- Clear description of the bug
- Steps to reproduce
- Expected vs actual behavior
- Screenshots if applicable
- Environment information
- Browser/device information

### Feature Requests

Include:
- Clear description of the feature
- Use case and rationale
- Proposed solution
- Alternative solutions considered
- Additional context

## 🎯 Areas Needing Help

### High Priority

1. **Smart Contract Development**
   - Payment routing contracts
   - Lending protocol contracts
   - Stablecoin management

2. **Backend Services**
   - KYC/AML integration
   - Oracle integration
   - Compliance engine

3. **Mobile Development**
   - React Native app
   - Mobile wallet integration
   - Offline functionality

### Medium Priority

1. **Internationalization**
   - Translation to local languages
   - Cultural adaptation
   - Local payment methods

2. **Agent Network**
   - Agent onboarding system
   - Training materials
   - Support tools

3. **Analytics**
   - User behavior tracking
   - Performance analytics
   - Business intelligence

### Good First Issues

If you're new to the project, look for issues labeled:
- `good-first-issue`
- `documentation`
- `help-wanted`
- `beginner`

## 🙏 Thank You

Thank you for contributing to financial inclusion! Your work helps bring financial services to people who need them most. Every line of code, every bug fix, and every documentation improvement makes a difference.

Together, we can build a more inclusive financial future.

---

**Questions?** Feel free to open an issue or reach out to the maintainers.

**Ready to contribute?** Start with our [good first issues](https://github.com/your-repo/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22)!
