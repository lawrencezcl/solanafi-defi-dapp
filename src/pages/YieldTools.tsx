import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import { useWallet } from '@solana/wallet-adapter-react';
import { yieldAggregator } from '../services/blockchain';
import {
  ArrowLeft,
  Wallet,
  TrendingUp,
  Shield,
  Zap,
  AlertTriangle,
  CheckCircle,
  BarChart3,
  PieChart,
  Activity
} from 'lucide-react';

export default function YieldTools() {
  const { connected, publicKey } = useWallet();
  const [selectedStrategy, setSelectedStrategy] = useState<string | null>(null);
  const [depositAmount, setDepositAmount] = useState('');
  const [processing, setProcessing] = useState(false);
  const [portfolio, setPortfolio] = useState<any>(null);

  // Fetch portfolio data
  useEffect(() => {
    const fetchPortfolio = async () => {
      if (publicKey) {
        try {
          const data = await yieldAggregator.getPortfolio(publicKey);
          setPortfolio(data);
        } catch (error) {
          console.error('Failed to fetch portfolio:', error);
        }
      }
    };
    fetchPortfolio();
  }, [publicKey]);

  const handleDeposit = async (strategyId: string) => {
    if (!publicKey) {
      alert('Please connect your wallet first');
      return;
    }

    const amount = parseFloat(depositAmount);
    if (!amount || amount <= 0) {
      alert('Please enter a valid amount');
      return;
    }

    try {
      setProcessing(true);
      const signature = await yieldAggregator.depositToStrategy(publicKey, strategyId, amount);
      alert(`Deposit successful! Transaction: ${signature}`);
      setDepositAmount('');
      
      // Refresh portfolio
      const data = await yieldAggregator.getPortfolio(publicKey);
      setPortfolio(data);
    } catch (error) {
      console.error('Deposit error:', error);
      alert('Deposit failed. Please try again.');
    } finally {
      setProcessing(false);
    }
  };

  const strategies = [
    {
      id: 'conservative',
      name: 'Conservative Growth',
      icon: Shield,
      risk: 'Very Low',
      apy: '6-8%',
      protocols: ['Kamino Lend', 'Save Finance'],
      minDeposit: 10,
      lockup: 0,
      color: 'from-green-500 to-emerald-600',
      description: 'Stable returns with government-backed protocols. Perfect for beginners.',
      features: ['Instant withdrawal', 'Insurance covered', 'Government bonds'],
      allocation: { bonds: 70, stableLending: 30 }
    },
    {
      id: 'balanced',
      name: 'Balanced Portfolio',
      icon: BarChart3,
      risk: 'Low-Medium',
      apy: '8-12%',
      protocols: ['Marinade', 'Jupiter', 'Raydium'],
      minDeposit: 50,
      lockup: 30,
      color: 'from-blue-500 to-cyan-600',
      description: 'Diversified approach balancing stability and growth.',
      features: ['Auto-rebalancing', 'Multi-protocol', 'Monthly compounding'],
      allocation: { staking: 40, lending: 35, lpFarming: 25 }
    },
    {
      id: 'aggressive',
      name: 'High Growth',
      icon: TrendingUp,
      risk: 'Medium-High',
      apy: '15-25%',
      protocols: ['Orca', 'Drift', 'Kamino'],
      minDeposit: 100,
      lockup: 90,
      color: 'from-orange-500 to-red-600',
      description: 'Maximum returns through advanced DeFi strategies.',
      features: ['Leverage options', 'Yield optimization', 'Expert management'],
      allocation: { lpFarming: 50, yieldAggregation: 30, leveraged: 20 }
    }
  ];

  const selected = strategies.find(s => s.id === selectedStrategy);

  const calculateProjection = () => {
    const deposit = parseFloat(depositAmount) || 0;
    const avgAPY = selected ? parseFloat(selected.apy.split('-')[1].replace('%', '')) / 100 : 0.12;
    const monthly = deposit * (avgAPY / 12);
    const yearly = deposit * avgAPY;
    return {
      monthly: monthly.toFixed(2),
      yearly: yearly.toFixed(2),
      fiveYear: (deposit * Math.pow(1 + avgAPY, 5)).toFixed(2)
    };
  };

  const projection = calculateProjection();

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
              <h1 className="text-xl font-bold text-gray-900">Yield Tools</h1>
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
              Connect your wallet to start earning passive income
            </p>
            <WalletMultiButton />
          </div>
        ) : (
          <div className="space-y-8">
            {/* Portfolio Summary */}
            {portfolio && (
            <div className="bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl p-8 text-white">
              <h2 className="text-2xl font-bold mb-6">Your Yield Portfolio</h2>
              <div className="grid md:grid-cols-4 gap-6">
                <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
                  <div className="text-sm text-orange-100 mb-1">Total Deposited</div>
                  <div className="text-3xl font-bold">${portfolio.totalValue.toLocaleString()}</div>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
                  <div className="text-sm text-orange-100 mb-1">Active Positions</div>
                  <div className="text-3xl font-bold">{portfolio.positions.length}</div>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
                  <div className="text-sm text-orange-100 mb-1">Total Earnings</div>
                  <div className="text-3xl font-bold text-green-300">+${portfolio.positions.reduce((acc: number, p: any) => acc + p.earnings, 0).toFixed(2)}</div>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
                  <div className="text-sm text-orange-100 mb-1">Avg APY</div>
                  <div className="text-3xl font-bold">{(portfolio.positions.reduce((acc: number, p: any) => acc + p.apy, 0) / portfolio.positions.length).toFixed(1)}%</div>
                </div>
              </div>
            </div>
            )}

            {/* Investment Strategies */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Choose Your Strategy</h2>
              <div className="grid md:grid-cols-3 gap-6">
                {strategies.map((strategy) => (
                  <div
                    key={strategy.id}
                    onClick={() => setSelectedStrategy(strategy.id)}
                    className={`bg-white rounded-2xl shadow-sm border-2 cursor-pointer transition-all ${selectedStrategy === strategy.id ? 'border-orange-500 ring-2 ring-orange-200' : 'border-gray-200 hover:border-gray-300'}`}
                  >
                    <div className={`p-6 bg-gradient-to-br ${strategy.color} text-white rounded-t-2xl`}>
                      <strategy.icon className="h-12 w-12 mb-4" />
                      <h3 className="text-xl font-bold mb-2">{strategy.name}</h3>
                      <div className="text-3xl font-extrabold">{strategy.apy}</div>
                      <div className="text-sm text-white/80">Expected APY</div>
                    </div>
                    <div className="p-6 space-y-4">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Risk Level</span>
                        <span className={`font-semibold ${strategy.risk.includes('Low') ? 'text-green-600' : strategy.risk.includes('Medium') ? 'text-orange-600' : 'text-red-600'}`}>
                          {strategy.risk}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Min. Deposit</span>
                        <span className="font-semibold text-gray-900">${strategy.minDeposit}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Lockup</span>
                        <span className="font-semibold text-gray-900">{strategy.lockup === 0 ? 'None' : `${strategy.lockup} days`}</span>
                      </div>
                      <p className="text-sm text-gray-600 pt-3 border-t border-gray-200">
                        {strategy.description}
                      </p>
                      <div className="space-y-2 pt-2">
                        {strategy.features.map((feature, index) => (
                          <div key={index} className="flex items-center text-xs text-gray-700">
                            <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                            {feature}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Deposit Form */}
            {selectedStrategy && (
              <div className="grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                  <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
                    <h3 className="text-2xl font-bold text-gray-900 mb-6">Deposit Funds</h3>
                    
                    <div className="mb-6">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Amount to Deposit (USDC)
                      </label>
                      <input
                        type="number"
                        value={depositAmount}
                        onChange={(e) => setDepositAmount(e.target.value)}
                        className="w-full px-4 py-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent text-2xl font-bold"
                        placeholder="0.00"
                      />
                      <p className="text-sm text-gray-500 mt-2">
                        Minimum: ${selected?.minDeposit} • Available: $1,250.00
                      </p>
                    </div>

                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
                      <h4 className="font-semibold text-gray-900 mb-4">Earnings Projection</h4>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Monthly</span>
                          <span className="font-semibold text-gray-900">${projection.monthly}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Yearly</span>
                          <span className="font-semibold text-gray-900">${projection.yearly}</span>
                        </div>
                        <div className="pt-3 border-t border-blue-200 flex justify-between">
                          <span className="font-semibold text-gray-900">5-Year Projection</span>
                          <span className="font-bold text-xl text-orange-600">${projection.fiveYear}</span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6 flex items-start space-x-3">
                      <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5 flex-shrink-0" />
                      <div className="text-sm text-yellow-800">
                        <p className="font-semibold mb-1">Risk Disclosure</p>
                        <p>DeFi investments carry risk. Past performance doesn't guarantee future returns. Only invest what you can afford to lose.</p>
                      </div>
                    </div>

                    <button className="w-full py-4 bg-gradient-to-r from-orange-500 to-red-600 text-white font-bold rounded-lg hover:shadow-xl transition-all">
                      Deposit & Start Earning
                    </button>
                  </div>
                </div>

                {/* Strategy Details */}
                <div className="space-y-6">
                  <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                    <h3 className="font-bold text-gray-900 mb-4">Asset Allocation</h3>
                    <div className="space-y-3">
                      {Object.entries(selected.allocation).map(([type, percentage]) => (
                        <div key={type}>
                          <div className="flex justify-between text-sm mb-1">
                            <span className="text-gray-700 capitalize">{type.replace(/([A-Z])/g, ' $1')}</span>
                            <span className="font-semibold text-gray-900">{percentage}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div className={`bg-gradient-to-r ${selected.color} h-2 rounded-full`} style={{width: `${percentage}%`}}></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                    <h3 className="font-bold text-gray-900 mb-4">Protocols Used</h3>
                    <div className="space-y-2">
                      {selected.protocols.map((protocol, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <span className="text-sm font-medium text-gray-700">{protocol}</span>
                          <CheckCircle className="h-5 w-5 text-green-500" />
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className={`bg-gradient-to-br ${selected.color} rounded-2xl p-6 text-white`}>
                    <Shield className="h-8 w-8 mb-3" />
                    <h3 className="font-bold mb-2">Insurance Protection</h3>
                    <p className="text-sm text-white/90 mb-4">
                      All investments are covered by protocol insurance up to $10,000 per user
                    </p>
                    <button className="text-sm text-white underline hover:no-underline">
                      Learn about insurance
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Active Positions */}
            {portfolio && portfolio.positions && portfolio.positions.length > 0 && (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-2xl font-bold text-gray-900">Active Positions</h2>
              </div>
              <div className="divide-y divide-gray-200">
                {portfolio.positions.map((position: any, index: number) => (
                  <div key={index} className="p-6 flex items-center justify-between hover:bg-gray-50 transition-colors">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-600 rounded-full flex items-center justify-center">
                        <Activity className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900">{position.protocol}</div>
                        <div className="text-sm text-gray-500">
                          ${position.amount.toLocaleString()} deposited • {position.apy}% APY
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-green-600">+${position.earnings.toFixed(2)}</div>
                      <div className="text-sm text-gray-500">earnings</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            )}

            {/* Performance Chart Placeholder */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Performance Over Time</h2>
              <div className="h-64 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl flex items-center justify-center">
                <div className="text-center text-gray-500">
                  <PieChart className="h-16 w-16 mx-auto mb-4" />
                  <p className="font-medium">Portfolio performance chart</p>
                  <p className="text-sm">Coming soon - Live data visualization</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
