import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import { useWallet } from '@solana/wallet-adapter-react';
import { stablecoinManager } from '../services/blockchain';
import {
  ArrowLeft,
  Wallet,
  Shield,
  ArrowUpRight,
  ArrowDownLeft,
  RefreshCw,
  Users,
  Lock,
  CheckCircle,
  AlertCircle
} from 'lucide-react';

export default function StablecoinWallet() {
  const { connected, publicKey } = useWallet();
  const [activeTab, setActiveTab] = useState<'convert' | 'transfer' | 'recover'>('convert');
  const [convertAmount, setConvertAmount] = useState('');
  const [fromCurrency, setFromCurrency] = useState('NGN');
  const [toCurrency, setToCurrency] = useState('USDC');
  const [processing, setProcessing] = useState(false);
  const [balances, setBalances] = useState({
    NGN: 0,
    USDC: 0,
    USDT: 0,
    SOL: 0
  });

  // Fetch real wallet balances
  useEffect(() => {
    const fetchBalances = async () => {
      if (publicKey) {
        try {
          const balance = await stablecoinManager.getBalance(publicKey);
          setBalances({
            NGN: 0, // Would require SPL token integration
            USDC: balance.usdc,
            USDT: balance.usdt,
            SOL: balance.sol
          });
        } catch (error) {
          console.error('Failed to fetch balances:', error);
        }
      }
    };
    fetchBalances();
  }, [publicKey]);

  const exchangeRates = {
    NGN: 420, // NGN per 1 USD
    USDC: 1,
    USDT: 1,
    SOL: 95
  };

  const calculateConversion = () => {
    const amount = parseFloat(convertAmount) || 0;
    const fromRate = exchangeRates[fromCurrency as keyof typeof exchangeRates];
    const toRate = exchangeRates[toCurrency as keyof typeof exchangeRates];
    const converted = (amount / fromRate) * toRate;
    const fee = converted * 0.01; // 1% fee
    return {
      amount: converted.toFixed(2),
      fee: fee.toFixed(2),
      total: (converted - fee).toFixed(2)
    };
  };

  const conversion = calculateConversion();

  // Mock guardians for social recovery
  const guardians = [
    { name: 'John Doe', email: 'john@example.com', status: 'active' },
    { name: 'Sarah Smith', email: 'sarah@example.com', status: 'active' },
    { name: 'Mike Johnson', email: 'mike@example.com', status: 'pending' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Link to="/dashboard" className="p-2 hover:bg-gray-100 rounded-lg">
                <ArrowLeft className="h-5 w-5" />
              </Link>
              <h1 className="text-xl font-bold text-gray-900">Stablecoin Wallet</h1>
            </div>
            <WalletMultiButton />
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!connected ? (
          <div className="text-center py-20">
            <Wallet className="h-20 w-20 mx-auto text-gray-400 mb-4" />
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Connect Your Wallet</h2>
            <p className="text-gray-600 mb-8">
              Connect your wallet to access stablecoin features
            </p>
            <WalletMultiButton />
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Balance Overview */}
              <div className="bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl p-8 text-white">
                <h2 className="text-2xl font-bold mb-6">Your Balance</h2>
                <div className="grid grid-cols-2 gap-6">
                  {Object.entries(balances).map(([currency, amount]) => (
                    <div key={currency} className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
                      <div className="text-sm text-purple-100 mb-1">{currency}</div>
                      <div className="text-3xl font-bold">
                        {currency === 'NGN' ? '₦' : currency === 'SOL' ? '' : '$'}
                        {amount.toLocaleString()}
                      </div>
                      {currency === 'NGN' && (
                        <div className="text-sm text-purple-100 mt-1">
                          ≈ ${(amount / exchangeRates.NGN).toFixed(2)}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                <div className="mt-6 p-4 bg-white/10 rounded-lg">
                  <div className="flex items-center justify-between">
                    <span className="text-purple-100">Total Portfolio Value</span>
                    <span className="text-2xl font-bold">${(balances.USDC + balances.USDT + (balances.NGN / exchangeRates.NGN) + (balances.SOL * exchangeRates.SOL)).toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {/* Action Tabs */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200">
                <div className="flex border-b border-gray-200">
                  {[
                    { id: 'convert', label: 'Convert', icon: RefreshCw },
                    { id: 'transfer', label: 'Transfer', icon: ArrowUpRight },
                    { id: 'recover', label: 'Social Recovery', icon: Users },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id as any)}
                      className={`flex-1 flex items-center justify-center space-x-2 py-4 font-semibold transition-colors ${activeTab === tab.id ? 'text-purple-600 border-b-2 border-purple-600' : 'text-gray-600 hover:text-gray-900'}`}
                    >
                      <tab.icon className="h-5 w-5" />
                      <span className="hidden sm:inline">{tab.label}</span>
                    </button>
                  ))}
                </div>

                <div className="p-8">
                  {activeTab === 'convert' && (
                    <div className="space-y-6">
                      <div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-2">
                          Protect Against Inflation
                        </h3>
                        <p className="text-gray-600">
                          Convert your local currency to stable USD-pegged tokens
                        </p>
                      </div>

                      {/* From Currency */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          From
                        </label>
                        <div className="flex space-x-4">
                          <select
                            value={fromCurrency}
                            onChange={(e) => setFromCurrency(e.target.value)}
                            className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                          >
                            {Object.keys(balances).map((currency) => (
                              <option key={currency} value={currency}>{currency}</option>
                            ))}
                          </select>
                          <input
                            type="number"
                            value={convertAmount}
                            onChange={(e) => setConvertAmount(e.target.value)}
                            className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-xl font-bold"
                            placeholder="0.00"
                          />
                        </div>
                        <p className="text-sm text-gray-500 mt-2">
                          Available: {balances[fromCurrency as keyof typeof balances].toLocaleString()} {fromCurrency}
                        </p>
                      </div>

                      {/* Exchange Icon */}
                      <div className="flex justify-center">
                        <button
                          onClick={() => {
                            const temp = fromCurrency;
                            setFromCurrency(toCurrency);
                            setToCurrency(temp);
                          }}
                          className="p-3 bg-purple-100 text-purple-600 rounded-full hover:bg-purple-200 transition-colors"
                        >
                          <RefreshCw className="h-5 w-5" />
                        </button>
                      </div>

                      {/* To Currency */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          To
                        </label>
                        <div className="flex space-x-4">
                          <select
                            value={toCurrency}
                            onChange={(e) => setToCurrency(e.target.value)}
                            className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                          >
                            {Object.keys(balances).filter(c => c !== fromCurrency).map((currency) => (
                              <option key={currency} value={currency}>{currency}</option>
                            ))}
                          </select>
                          <div className="flex-1 px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-xl font-bold text-gray-900">
                            {conversion.amount}
                          </div>
                        </div>
                      </div>

                      {/* Conversion Details */}
                      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Exchange Rate</span>
                          <span className="font-semibold">
                            1 {fromCurrency} = {(exchangeRates[toCurrency as keyof typeof exchangeRates] / exchangeRates[fromCurrency as keyof typeof exchangeRates]).toFixed(4)} {toCurrency}
                          </span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Fee (1%)</span>
                          <span className="font-semibold">{conversion.fee} {toCurrency}</span>
                        </div>
                        <div className="pt-2 border-t border-blue-200 flex justify-between">
                          <span className="font-semibold text-gray-900">You Receive</span>
                          <span className="font-bold text-xl text-purple-600">{conversion.total} {toCurrency}</span>
                        </div>
                      </div>

                      <button className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold rounded-lg hover:shadow-xl transition-all">
                        Convert Now
                      </button>
                    </div>
                  )}

                  {activeTab === 'transfer' && (
                    <div className="space-y-6">
                      <div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-2">
                          Send Stablecoins
                        </h3>
                        <p className="text-gray-600">
                          Transfer USDC/USDT to any Solana wallet
                        </p>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Recipient Address
                        </label>
                        <input
                          type="text"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                          placeholder="Enter Solana wallet address"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Amount
                        </label>
                        <div className="flex space-x-4">
                          <select className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent">
                            <option>USDC</option>
                            <option>USDT</option>
                          </select>
                          <input
                            type="number"
                            className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-xl font-bold"
                            placeholder="0.00"
                          />
                        </div>
                      </div>

                      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 flex items-start space-x-3">
                        <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
                        <div className="text-sm text-yellow-800">
                          <p className="font-semibold mb-1">Double-Check Address</p>
                          <p>Transactions on the blockchain cannot be reversed. Please verify the recipient address carefully.</p>
                        </div>
                      </div>

                      <button className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold rounded-lg hover:shadow-xl transition-all">
                        Send
                      </button>
                    </div>
                  )}

                  {activeTab === 'recover' && (
                    <div className="space-y-6">
                      <div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-2">
                          Social Recovery
                        </h3>
                        <p className="text-gray-600">
                          Protect your wallet with trusted guardians
                        </p>
                      </div>

                      <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                        <div className="flex items-start space-x-3">
                          <Shield className="h-5 w-5 text-purple-600 mt-0.5" />
                          <div className="text-sm text-purple-800">
                            <p className="font-semibold mb-1">How It Works</p>
                            <p>Select 3-5 trusted contacts as guardians. If you lose access, they can help you recover your wallet.</p>
                          </div>
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between items-center mb-4">
                          <h4 className="font-semibold text-gray-900">Your Guardians</h4>
                          <button className="text-purple-600 font-semibold text-sm hover:text-purple-700">
                            + Add Guardian
                          </button>
                        </div>
                        <div className="space-y-3">
                          {guardians.map((guardian, index) => (
                            <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
                              <div className="flex items-center space-x-3">
                                <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                                  <Users className="h-5 w-5 text-purple-600" />
                                </div>
                                <div>
                                  <div className="font-semibold text-gray-900">{guardian.name}</div>
                                  <div className="text-sm text-gray-600">{guardian.email}</div>
                                </div>
                              </div>
                              <div className={`px-3 py-1 rounded-full text-xs font-semibold ${guardian.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                                {guardian.status}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                        <h4 className="font-semibold text-gray-900 mb-3">Recovery Settings</h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Required Approvals</span>
                            <span className="font-semibold text-gray-900">2 of 3</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Recovery Window</span>
                            <span className="font-semibold text-gray-900">48 hours</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Timelock Period</span>
                            <span className="font-semibold text-gray-900">24 hours</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Security Features */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                <h3 className="font-bold text-gray-900 mb-4 flex items-center">
                  <Shield className="h-5 w-5 mr-2 text-purple-600" />
                  Security Features
                </h3>
                <ul className="space-y-3">
                  {[
                    'Multi-signature protection',
                    'Social recovery system',
                    'Biometric authentication',
                    'Hardware wallet support',
                    'Transaction limits',
                    'Real-time monitoring'
                  ].map((feature, index) => (
                    <li key={index} className="flex items-center space-x-2 text-sm text-gray-700">
                      <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Why Stablecoins */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                <h3 className="font-bold text-gray-900 mb-4">Why Use Stablecoins?</h3>
                <div className="space-y-4">
                  {[
                    { title: 'Inflation Protection', desc: 'Value stays stable unlike local currency' },
                    { title: 'Global Access', desc: 'Send and receive worldwide instantly' },
                    { title: 'Earn Interest', desc: 'Generate yield on your savings' },
                    { title: 'Always Liquid', desc: 'Convert back anytime' },
                  ].map((benefit, index) => (
                    <div key={index}>
                      <div className="font-semibold text-gray-900 text-sm">{benefit.title}</div>
                      <div className="text-xs text-gray-600">{benefit.desc}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Educational */}
              <div className="bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl p-6 text-white">
                <h3 className="font-bold mb-2">New to Stablecoins?</h3>
                <p className="text-sm text-purple-100 mb-4">
                  Learn how stablecoins can protect your savings and enable global transactions
                </p>
                <button className="w-full px-4 py-2 bg-white text-purple-600 font-semibold rounded-lg hover:bg-purple-50 transition-colors">
                  Learn More
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
