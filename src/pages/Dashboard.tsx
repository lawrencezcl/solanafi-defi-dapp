import { Link } from 'react-router-dom';
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import { useWallet, useConnection } from '@solana/wallet-adapter-react';
import { useState, useEffect } from 'react';
import { 
  Wallet, 
  TrendingUp, 
  DollarSign, 
  ArrowRight,
  Globe,
  CreditCard,
  PiggyBank,
  LineChart,
  Menu,
  Bell,
  Settings,
  AlertCircle
} from 'lucide-react';

export default function Dashboard() {
  const { publicKey, connected, connecting, disconnect } = useWallet();
  const { connection } = useConnection();
  const [balance, setBalance] = useState({ total: 0, usdc: 0, sol: 0, percentChange: 0 });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Safe wallet address formatting with fallback
  const formatWalletAddress = (address: string | null) => {
    if (!address) return 'Not Connected';
    try {
      return `${address.slice(0, 8)}...${address.slice(-8)}`;
    } catch (err) {
      console.error('Error formatting wallet address:', err);
      return 'Invalid Address';
    }
  };

  // Load balance with error handling
  useEffect(() => {
    const loadBalance = async () => {
      if (!publicKey || !connection) return;
      
      setIsLoading(true);
      setError(null);
      
      try {
        // Mock balance data for demo - in real app would fetch from blockchain
        setBalance({
          total: 45230,
          usdc: 108.00,
          sol: 2.5,
          percentChange: 2.4
        });
      } catch (err) {
        console.error('Error loading balance:', err);
        setError('Failed to load balance');
        setBalance({ total: 0, usdc: 0, sol: 0, percentChange: 0 });
      } finally {
        setIsLoading(false);
      }
    };

    if (connected) {
      loadBalance();
    }
  }, [publicKey, connection, connected]);

  const recentActivity = [
    { type: 'sent', amount: 5000, recipient: 'John', time: '2 hours ago', icon: '↗' },
    { type: 'received', amount: 12000, sender: 'Sarah', time: '5 hours ago', icon: '↙' },
    { type: 'yield', amount: 250, protocol: 'Lending Pool', time: '1 day ago', icon: '📊' },
    { type: 'loan', amount: 50000, status: 'Approved', time: '2 days ago', icon: '💰' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white border-b shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Link to="/" className="flex items-center space-x-2">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg flex items-center justify-center">
                  <Wallet className="h-6 w-6 text-white" />
                </div>
                <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                  SolanaFi
                </span>
              </Link>
            </div>
            <div className="flex items-center space-x-4">
              <button className="p-2 hover:bg-gray-100 rounded-lg">
                <Bell className="h-5 w-5 text-gray-600" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-lg">
                <Settings className="h-5 w-5 text-gray-600" />
              </button>
              <WalletMultiButton />
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!connected ? (
          <div className="text-center py-20">
            <Wallet className="h-20 w-20 mx-auto text-gray-400 mb-4" />
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              {connecting ? 'Connecting...' : 'Connect Your Wallet'}
            </h2>
            <p className="text-gray-600 mb-8">
              {connecting 
                ? 'Please connect your wallet to continue'
                : 'Connect your Solana wallet to access your dashboard and start using DeFi services'
              }
            </p>
            <WalletMultiButton />
          </div>
        ) : error ? (
          <div className="text-center py-20">
            <AlertCircle className="h-20 w-20 mx-auto text-red-400 mb-4" />
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Connection Error</h2>
            <p className="text-gray-600 mb-8">{error}</p>
            <button 
              onClick={() => disconnect()}
              className="bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700"
            >
              Disconnect & Retry
            </button>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Welcome Section */}
            <div className="bg-gradient-to-br from-purple-600 to-blue-600 rounded-2xl p-8 text-white">
              <h1 className="text-3xl font-bold mb-2">Welcome back!</h1>
              <p className="text-purple-100 mb-6">
                Wallet: {formatWalletAddress(publicKey?.toBase58() || null)}
              </p>
              
              {isLoading ? (
                <div className="animate-pulse">
                  <div className="h-8 bg-white/20 rounded w-48 mb-4"></div>
                  <div className="grid md:grid-cols-3 gap-6">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                        <div className="h-4 bg-white/20 rounded w-20 mb-2"></div>
                        <div className="h-8 bg-white/20 rounded w-24 mb-1"></div>
                        <div className="h-3 bg-white/20 rounded w-32"></div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="grid md:grid-cols-3 gap-6 mt-8">
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                    <div className="text-purple-200 text-sm mb-1">Total Balance</div>
                    <div className="text-3xl font-bold mb-1">₦{balance.total.toLocaleString()}</div>
                    <div className="text-sm text-purple-200">≈ ${balance.usdc.toFixed(2)} USD</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                    <div className="text-purple-200 text-sm mb-1">This Week</div>
                    <div className={`text-3xl font-bold mb-1 ${balance.percentChange > 0 ? 'text-green-300' : 'text-red-300'}`}>
                      {balance.percentChange > 0 ? '+' : ''}{balance.percentChange}%
                    </div>
                    <div className="text-sm text-purple-200">Portfolio growth</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                    <div className="text-purple-200 text-sm mb-1">Active Loans</div>
                    <div className="text-3xl font-bold mb-1">0</div>
                    <div className="text-sm text-purple-200">No outstanding debt</div>
                  </div>
                </div>
              )}
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { icon: Globe, label: 'Send Money', link: '/payments', color: 'from-blue-500 to-cyan-500' },
                { icon: DollarSign, label: 'Get Loan', link: '/lending', color: 'from-green-500 to-emerald-500' },
                { icon: PiggyBank, label: 'Save', link: '/wallet', color: 'from-purple-500 to-pink-500' },
                { icon: LineChart, label: 'Invest', link: '/yield', color: 'from-orange-500 to-red-500' },
              ].map((action, index) => (
                <Link
                  key={index}
                  to={action.link}
                  className="bg-white p-6 rounded-xl border-2 border-gray-100 hover:border-gray-200 hover:shadow-lg transition-all text-center"
                >
                  <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${action.color} text-white mb-3`}>
                    <action.icon className="h-6 w-6" />
                  </div>
                  <div className="font-semibold text-gray-900">{action.label}</div>
                </Link>
              ))}
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-2xl font-bold text-gray-900">Recent Activity</h2>
              </div>
              <div className="divide-y divide-gray-200">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="p-6 flex items-center justify-between hover:bg-gray-50 transition-colors">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-2xl">
                        {activity.icon}
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900 capitalize">
                          {activity.type}
                          {activity.recipient && ` to ${activity.recipient}`}
                          {activity.sender && ` from ${activity.sender}`}
                          {activity.protocol && ` - ${activity.protocol}`}
                          {activity.status && ` - ${activity.status}`}
                        </div>
                        <div className="text-sm text-gray-500">{activity.time}</div>
                      </div>
                    </div>
                    <div className={`font-bold ${activity.type === 'received' || activity.type === 'yield' ? 'text-green-600' : 'text-gray-900'}`}>
                      {activity.type === 'received' || activity.type === 'yield' ? '+' : activity.type === 'sent' ? '-' : ''}
                      ₦{activity.amount.toLocaleString()}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Portfolio Summary */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Asset Distribution</h3>
                <div className="space-y-4">
                  {[
                    { name: 'USDC', amount: 108.00, percentage: 60, color: 'bg-blue-500' },
                    { name: 'SOL', amount: 2.5, percentage: 30, color: 'bg-purple-500' },
                    { name: 'Other', amount: 15.50, percentage: 10, color: 'bg-gray-500' },
                  ].map((asset, index) => (
                    <div key={index}>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="font-medium text-gray-700">{asset.name}</span>
                        <span className="text-gray-900 font-semibold">${asset.amount}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className={`${asset.color} h-2 rounded-full`} style={{width: `${asset.percentage}%`}}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Quick Stats</h3>
                <div className="space-y-4">
                  {[
                    { label: 'Total Transactions', value: '47' },
                    { label: 'Countries Sent To', value: '5' },
                    { label: 'Average APY', value: '8.2%' },
                    { label: 'Credit Score', value: '750/850' },
                  ].map((stat, index) => (
                    <div key={index} className="flex justify-between items-center">
                      <span className="text-gray-600">{stat.label}</span>
                      <span className="text-gray-900 font-bold text-lg">{stat.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
