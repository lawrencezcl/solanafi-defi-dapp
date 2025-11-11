import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import { useWallet } from '@solana/wallet-adapter-react';
import { microLending } from '../services/blockchain';
import {
  ArrowLeft,
  Wallet,
  TrendingUp,
  Users,
  Shield,
  CheckCircle,
  AlertCircle,
  Clock
} from 'lucide-react';

export default function MicroLending() {
  const { connected, publicKey } = useWallet();
  const [loanAmount, setLoanAmount] = useState('50000');
  const [loanTerm, setLoanTerm] = useState(3);
  const [loanType, setLoanType] = useState<'individual' | 'group'>('individual');
  const [processing, setProcessing] = useState(false);
  const [creditScore, setCreditScore] = useState(750);
  const [altDataScore, setAltDataScore] = useState(720);
  const repaymentStreak = 12;

  // Fetch real credit score from blockchain
  useEffect(() => {
    const fetchCreditScore = async () => {
      if (publicKey) {
        try {
          const scores = await microLending.calculateCreditScore(publicKey);
          setCreditScore(scores.combined);
          setAltDataScore(scores.alternative);
        } catch (error) {
          console.error('Failed to fetch credit score:', error);
        }
      }
    };
    fetchCreditScore();
  }, [publicKey]);

  const calculateInterest = () => {
    const principal = parseFloat(loanAmount) || 0;
    const terms = microLending.calculateLoanTerms(principal, creditScore, loanTerm);

    return {
      rate: terms.interestRate.toFixed(2),
      monthlyPayment: terms.monthlyPayment.toFixed(2),
      totalPayment: terms.totalPayment.toFixed(2),
      totalInterest: terms.totalInterest.toFixed(2)
    };
  };

  const handleApplyLoan = async () => {
    if (!publicKey) {
      alert('Please connect your wallet first');
      return;
    }

    try {
      setProcessing(true);
      const amount = parseFloat(loanAmount);
      const signature = await microLending.createLoan(publicKey, amount, loanTerm, loanType);
      alert(`Loan application submitted! Transaction: ${signature}`);
    } catch (error) {
      console.error('Loan application error:', error);
      alert('Loan application failed. Please try again.');
    } finally {
      setProcessing(false);
    }
  };

  const loanCalc = calculateInterest();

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
              <h1 className="text-xl font-bold text-gray-900">Micro-Lending</h1>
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
              Connect your wallet to apply for a micro-loan
            </p>
            <WalletMultiButton />
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Application Form */}
            <div className="lg:col-span-2 space-y-6">
              {/* Credit Score Display */}
              <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl p-8 text-white">
                <h2 className="text-2xl font-bold mb-6">Your Credit Profile</h2>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-sm text-green-100 mb-1">Credit Score</div>
                    <div className="text-4xl font-bold">{creditScore}</div>
                    <div className="text-sm text-green-100 mt-1">/850</div>
                  </div>
                  <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-sm text-green-100 mb-1">Alt Data Score</div>
                    <div className="text-4xl font-bold">{altDataScore}</div>
                    <div className="text-sm text-green-100 mt-1">Mobile data</div>
                  </div>
                  <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-sm text-green-100 mb-1">Streak</div>
                    <div className="text-4xl font-bold">{repaymentStreak}</div>
                    <div className="text-sm text-green-100 mt-1">months</div>
                  </div>
                </div>
                <div className="mt-6 p-4 bg-white/10 rounded-lg">
                  <div className="flex items-center space-x-2 text-green-50">
                    <TrendingUp className="h-5 w-5" />
                    <span className="font-semibold">Excellent rating!</span>
                  </div>
                  <p className="text-sm text-green-100 mt-1">
                    You qualify for our best rates and highest loan amounts
                  </p>
                </div>
              </div>

              {/* Loan Application */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Apply for Loan</h3>

                {/* Loan Type Selection */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Loan Type
                  </label>
                  <div className="grid md:grid-cols-2 gap-4">
                    <label className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${loanType === 'individual' ? 'border-green-500 bg-green-50' : 'border-gray-200 hover:border-gray-300'}`}>
                      <input
                        type="radio"
                        name="loanType"
                        value="individual"
                        checked={loanType === 'individual'}
                        onChange={(e) => setLoanType(e.target.value as 'individual')}
                        className="mr-3"
                      />
                      <div className="inline">
                        <div className="font-semibold text-gray-900">Individual Loan</div>
                        <div className="text-sm text-gray-600">Based on your credit history</div>
                      </div>
                    </label>

                    <label className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${loanType === 'group' ? 'border-green-500 bg-green-50' : 'border-gray-200 hover:border-gray-300'}`}>
                      <input
                        type="radio"
                        name="loanType"
                        value="group"
                        checked={loanType === 'group'}
                        onChange={(e) => setLoanType(e.target.value as 'group')}
                        className="mr-3"
                      />
                      <div className="inline">
                        <div className="font-semibold text-gray-900">Group Lending</div>
                        <div className="text-sm text-gray-600">Lower rates with social collateral</div>
                      </div>
                    </label>
                  </div>
                </div>

                {/* Loan Amount */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Loan Amount (NGN)
                  </label>
                  <input
                    type="number"
                    value={loanAmount}
                    onChange={(e) => setLoanAmount(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-2xl font-bold"
                    placeholder="0"
                  />
                  <p className="text-sm text-gray-500 mt-2">
                    Available: ₦5,000 - ₦500,000
                  </p>
                  <input
                    type="range"
                    min="5000"
                    max="500000"
                    step="5000"
                    value={loanAmount}
                    onChange={(e) => setLoanAmount(e.target.value)}
                    className="w-full mt-3"
                  />
                </div>

                {/* Loan Term */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Repayment Term
                  </label>
                  <div className="grid grid-cols-4 gap-3">
                    {[1, 3, 6, 12].map((months) => (
                      <button
                        key={months}
                        type="button"
                        onClick={() => setLoanTerm(months)}
                        className={`py-3 px-4 rounded-lg font-semibold transition-all ${loanTerm === months ? 'bg-green-500 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                      >
                        {months} {months === 1 ? 'month' : 'months'}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Loan Summary */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
                  <h4 className="font-semibold text-gray-900 mb-4">Loan Summary</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Interest Rate</span>
                      <span className="font-semibold text-gray-900">{loanCalc.rate}% APR</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Monthly Payment</span>
                      <span className="font-semibold text-gray-900">₦{parseFloat(loanCalc.monthlyPayment).toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Total Interest</span>
                      <span className="font-semibold text-gray-900">₦{parseFloat(loanCalc.totalInterest).toLocaleString()}</span>
                    </div>
                    <div className="pt-3 border-t border-blue-200 flex justify-between">
                      <span className="font-semibold text-gray-900">Total Repayment</span>
                      <span className="font-bold text-xl text-green-600">₦{parseFloat(loanCalc.totalPayment).toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                {loanType === 'group' && (
                  <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 mb-6">
                    <div className="flex items-start space-x-3">
                      <Users className="h-5 w-5 text-purple-600 mt-0.5" />
                      <div className="text-sm">
                        <p className="font-semibold text-purple-900 mb-1">Group Lending Benefit</p>
                        <p className="text-purple-800">
                          Form a group of 3-5 members for 2% lower interest rate. All members share responsibility.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                <button className="w-full py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold rounded-lg hover:shadow-xl transition-all">
                  Apply for Loan
                </button>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* How It Works */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                <h3 className="font-bold text-gray-900 mb-4">How It Works</h3>
                <div className="space-y-4">
                  {[
                    { icon: '1', title: 'Apply', desc: 'Fill out simple application' },
                    { icon: '2', title: 'Instant Decision', desc: 'AI-powered approval in minutes' },
                    { icon: '3', title: 'Receive Funds', desc: 'Money sent to your wallet' },
                    { icon: '4', title: 'Build Credit', desc: 'Improve score with payments' },
                  ].map((step, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div className="w-8 h-8 bg-green-100 text-green-600 rounded-full flex items-center justify-center font-bold text-sm">
                        {step.icon}
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900 text-sm">{step.title}</div>
                        <div className="text-xs text-gray-600">{step.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Alternative Data */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                <h3 className="font-bold text-gray-900 mb-4">Credit Factors</h3>
                <div className="space-y-3">
                  {[
                    { factor: 'Mobile Money History', score: 85, color: 'bg-green-500' },
                    { factor: 'Utility Payments', score: 92, color: 'bg-blue-500' },
                    { factor: 'On-chain Activity', score: 78, color: 'bg-purple-500' },
                    { factor: 'Social Collateral', score: 88, color: 'bg-orange-500' },
                  ].map((item, index) => (
                    <div key={index}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-700">{item.factor}</span>
                        <span className="font-semibold text-gray-900">{item.score}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className={`${item.color} h-2 rounded-full`} style={{width: `${item.score}%`}}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Benefits */}
              <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl p-6 text-white">
                <h3 className="font-bold mb-4">Why Choose Us?</h3>
                <ul className="space-y-3">
                  {[
                    'No traditional credit history needed',
                    'Alternative data scoring',
                    'Progressive credit limits',
                    'Build your credit score',
                    'Flexible repayment terms',
                    'Community support'
                  ].map((benefit, index) => (
                    <li key={index} className="flex items-center space-x-2 text-sm">
                      <CheckCircle className="h-4 w-4 flex-shrink-0" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
