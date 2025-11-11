import { Link } from 'react-router-dom';
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import { 
  ArrowRight, 
  Globe, 
  DollarSign, 
  Wallet, 
  TrendingUp, 
  Shield, 
  Zap,
  Users,
  CheckCircle
} from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50">
      {/* Navigation */}
      <nav className="bg-white border-b shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg flex items-center justify-center">
                <Wallet className="h-6 w-6 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                SolanaFi
              </span>
            </div>
            <div className="flex items-center space-x-4">
              <Link to="/dashboard" className="hidden md:block text-gray-600 hover:text-gray-900 font-medium">
                Dashboard
              </Link>
              <WalletMultiButton />
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-20 pb-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 mb-6">
              Financial Freedom for
              <span className="block bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Everyone, Everywhere
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Access cross-border payments, micro-lending, savings, and investment tools 
              built on Solana blockchain. Low fees, instant settlement, financial inclusion.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link 
                to="/dashboard" 
                className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:shadow-xl transition-all flex items-center space-x-2"
              >
                <span>Get Started</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
              <button className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-lg text-lg font-semibold hover:border-gray-400 transition-all">
                Watch Demo
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: '1.7B+', label: 'Underbanked Globally' },
              { value: '<3%', label: 'Transaction Fees' },
              { value: '<2s', label: 'Settlement Time' },
              { value: '$3.2T', label: 'Market Opportunity' },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-gray-900">{stat.value}</div>
                <div className="text-gray-600 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Services */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Complete DeFi Solutions
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Four powerful services designed for financial inclusion in emerging markets
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                icon: <Globe className="h-12 w-12" />,
                title: 'Cross-Border Payments',
                description: 'Send money internationally with 44% lower fees than traditional systems. Real-time FX rates, multiple corridors, instant settlement.',
                features: ['100+ corridors', 'Real-time FX', 'Compliance built-in'],
                link: '/payments',
                color: 'from-blue-500 to-cyan-500'
              },
              {
                icon: <DollarSign className="h-12 w-12" />,
                title: 'Micro-Lending',
                description: 'Access credit using alternative data and social collateral. Progressive limits, group lending, mobile money integration.',
                features: ['Alternative credit scoring', 'Social collateral', 'Progressive limits'],
                link: '/lending',
                color: 'from-green-500 to-emerald-500'
              },
              {
                icon: <Wallet className="h-12 w-12" />,
                title: 'Stablecoin Wallet',
                description: 'Protect savings from inflation with USDC/USDT. Mobile-first design, social recovery, biometric authentication.',
                features: ['Social recovery', 'KYC/AML compliant', 'Offline capable'],
                link: '/wallet',
                color: 'from-purple-500 to-pink-500'
              },
              {
                icon: <TrendingUp className="h-12 w-12" />,
                title: 'Yield-Generating Tools',
                description: 'Earn passive income through diversified DeFi protocols. Risk-adjusted strategies, auto-rebalancing, insurance coverage.',
                features: ['Multi-protocol', 'Auto-rebalancing', 'Insurance protected'],
                link: '/yield',
                color: 'from-orange-500 to-red-500'
              },
            ].map((service, index) => (
              <div key={index} className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl border-2 border-gray-100 hover:border-gray-200 hover:shadow-xl transition-all">
                <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${service.color} text-white mb-4`}>
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-gray-700">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link 
                  to={service.link}
                  className="inline-flex items-center text-purple-600 font-semibold hover:text-purple-700"
                >
                  Learn more <ArrowRight className="h-4 w-4 ml-1" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Solana */}
      <section className="py-20 bg-gradient-to-br from-purple-600 to-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Built on Solana
            </h2>
            <p className="text-xl text-purple-100 max-w-2xl mx-auto">
              High performance, low cost, and global scalability for financial inclusion
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Zap className="h-10 w-10" />,
                title: 'Lightning Fast',
                value: '< 400ms',
                description: 'Average block time for instant settlement'
              },
              {
                icon: <DollarSign className="h-10 w-10" />,
                title: 'Ultra Low Fees',
                value: '$0.00025',
                description: 'Average transaction cost'
              },
              {
                icon: <Users className="h-10 w-10" />,
                title: 'Massive Scale',
                value: '65,000 TPS',
                description: 'Theoretical transactions per second'
              }
            ].map((feature, index) => (
              <div key={index} className="text-center p-6 bg-white/10 backdrop-blur-sm rounded-2xl">
                <div className="inline-flex p-4 bg-white/20 rounded-xl mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold mb-2">{feature.title}</h3>
                <div className="text-4xl font-extrabold mb-2">{feature.value}</div>
                <p className="text-purple-100">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Security & Compliance */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Security & Compliance First
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Production-grade security architecture with multi-jurisdictional compliance support for UAE, Hong Kong, and Singapore regulations.
              </p>
              <div className="space-y-4">
                {[
                  'Multi-signature controls & circuit breakers',
                  'KYC/AML integration with real-time monitoring',
                  'VARA, SFC, MAS compliance frameworks',
                  'Hardware wallet support & social recovery',
                  'Audit logging & regulatory reporting',
                  'Insurance coverage for protocol risks'
                ].map((feature, index) => (
                  <div key={index} className="flex items-start">
                    <Shield className="h-6 w-6 text-green-500 mr-3 mt-0.5" />
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-blue-50 p-12 rounded-2xl">
              <div className="space-y-6">
                <div className="bg-white p-6 rounded-xl shadow-md">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-gray-600 font-medium">Smart Contract Security</span>
                    <span className="text-green-600 font-bold">100%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{width: '100%'}}></div>
                  </div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-md">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-gray-600 font-medium">Compliance Coverage</span>
                    <span className="text-green-600 font-bold">Multi-jurisdiction</span>
                  </div>
                  <div className="flex space-x-2">
                    {['UAE', 'HK', 'SG'].map((region) => (
                      <span key={region} className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                        {region}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-md">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-gray-600 font-medium">Audit Status</span>
                    <span className="text-green-600 font-bold">Verified</span>
                  </div>
                  <div className="text-sm text-gray-500">
                    Multiple independent security audits completed
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Start Your Financial Journey?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Join 1.7 billion people worldwide gaining access to modern financial services
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/dashboard" 
              className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:shadow-xl transition-all"
            >
              Launch App
            </Link>
            <button className="border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-gray-900 transition-all">
              Read Documentation
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg flex items-center justify-center">
                  <Wallet className="h-5 w-5 text-white" />
                </div>
                <span className="text-xl font-bold text-white">SolanaFi</span>
              </div>
              <p className="text-sm">
                Empowering financial inclusion through decentralized technology.
              </p>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-4">Services</h3>
              <ul className="space-y-2 text-sm">
                <li><Link to="/payments" className="hover:text-white">Cross-Border Payments</Link></li>
                <li><Link to="/lending" className="hover:text-white">Micro-Lending</Link></li>
                <li><Link to="/wallet" className="hover:text-white">Stablecoin Wallet</Link></li>
                <li><Link to="/yield" className="hover:text-white">Yield Tools</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-4">Resources</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white">Documentation</a></li>
                <li><a href="#" className="hover:text-white">API Reference</a></li>
                <li><a href="#" className="hover:text-white">Security</a></li>
                <li><a href="#" className="hover:text-white">Compliance</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white">About</a></li>
                <li><a href="#" className="hover:text-white">Blog</a></li>
                <li><a href="#" className="hover:text-white">Careers</a></li>
                <li><a href="#" className="hover:text-white">Contact</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-sm">
            <p>&copy; 2025 SolanaFi. Built for financial inclusion. Powered by Solana.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
