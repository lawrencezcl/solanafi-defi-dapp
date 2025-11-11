import { useState } from 'react';
import { Link } from 'react-router-dom';
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import { useWallet } from '@solana/wallet-adapter-react';
import { PublicKey } from '@solana/web3.js';
import { paymentRouter } from '../services/blockchain';
import {
  ArrowLeft,
  Wallet,
  Globe,
  DollarSign,
  Zap,
  ChevronRight,
  Check,
  Clock,
  AlertCircle
} from 'lucide-react';

export default function CrossBorderPayment() {
  const { connected, publicKey } = useWallet();
  const [step, setStep] = useState(1);
  const [processing, setProcessing] = useState(false);
  const [txSignature, setTxSignature] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    amount: '',
    recipientName: '',
    recipientPhone: '',
    recipientAddress: '',
    country: 'Nigeria',
    method: 'mobile'
  });

  const corridors = [
    { country: 'Nigeria', flag: '🇳🇬', rate: 800, fee: 0.5, methods: ['bank', 'mobile'] },
    { country: 'Kenya', flag: '🇰🇪', rate: 135, fee: 0.5, methods: ['mpesa', 'bank'] },
    { country: 'Ghana', flag: '🇬🇭', rate: 12, fee: 0.6, methods: ['bank', 'mobile'] },
    { country: 'India', flag: '🇮🇳', rate: 83, fee: 0.7, methods: ['upi', 'bank'] },
    { country: 'Philippines', flag: '🇵🇭', rate: 56, fee: 0.5, methods: ['gcash', 'bank'] },
  ];

  const selectedCorridor = corridors.find(c => c.country === formData.country);
  const sendAmount = parseFloat(formData.amount) || 0;
  const feeAmount = sendAmount * (selectedCorridor?.fee || 0) / 100;
  const receiveAmount = sendAmount * (selectedCorridor?.rate || 0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (step < 3) {
      setStep(step + 1);
      return;
    }
    
    // Final step - process payment
    if (!publicKey) {
      alert('Please connect your wallet first');
      return;
    }
    
    try {
      setProcessing(true);
      
      // Parse recipient address or use a dummy for demo
      const recipientKey = formData.recipientAddress 
        ? new PublicKey(formData.recipientAddress)
        : new PublicKey('11111111111111111111111111111111'); // Dummy for demo
      
      // Process payment through blockchain service
      const signature = await paymentRouter.processPayment(
        publicKey,
        recipientKey,
        parseFloat(formData.amount),
        'USD',
        formData.method
      );
      
      setTxSignature(signature);
      alert(`Payment initiated! Transaction: ${signature}`);
      
      // Reset form
      setTimeout(() => {
        setStep(1);
        setTxSignature(null);
        setFormData({
          amount: '',
          recipientName: '',
          recipientPhone: '',
          recipientAddress: '',
          country: 'Nigeria',
          method: 'mobile'
        });
      }, 3000);
      
    } catch (error) {
      console.error('Payment error:', error);
      alert('Payment failed. Please try again.');
    } finally {
      setProcessing(false);
    }
  };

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
              <h1 className="text-xl font-bold text-gray-900">Cross-Border Payments</h1>
            </div>
            <WalletMultiButton />
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!connected ? (
          <div className="text-center py-20">
            <Wallet className="h-20 w-20 mx-auto text-gray-400 mb-4" />
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Connect Your Wallet</h2>
            <p className="text-gray-600 mb-8">
              Connect your wallet to send money across borders
            </p>
            <WalletMultiButton />
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Form */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
                {/* Progress Steps */}
                <div className="flex items-center justify-between mb-8">
                  {[
                    { num: 1, label: 'Amount' },
                    { num: 2, label: 'Recipient' },
                    { num: 3, label: 'Method' },
                  ].map((s, index) => (
                    <div key={s.num} className="flex items-center">
                      <div className={`flex items-center justify-center w-10 h-10 rounded-full ${step >= s.num ? 'bg-purple-600 text-white' : 'bg-gray-200 text-gray-600'}`}>
                        {step > s.num ? <Check className="h-5 w-5" /> : s.num}
                      </div>
                      <span className="ml-2 text-sm font-medium text-gray-700 hidden sm:block">{s.label}</span>
                      {index < 2 && <ChevronRight className="h-5 w-5 text-gray-400 mx-2" />}
                    </div>
                  ))}
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {step === 1 && (
                    <>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Select Destination Country
                        </label>
                        <select
                          value={formData.country}
                          onChange={(e) => setFormData({...formData, country: e.target.value})}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        >
                          {corridors.map((corridor) => (
                            <option key={corridor.country} value={corridor.country}>
                              {corridor.flag} {corridor.country}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Amount to Send (USD)
                        </label>
                        <div className="relative">
                          <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                          <input
                            type="number"
                            value={formData.amount}
                            onChange={(e) => setFormData({...formData, amount: e.target.value})}
                            className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-2xl font-bold"
                            placeholder="0.00"
                            required
                          />
                        </div>
                        <p className="text-sm text-gray-500 mt-2">
                          Minimum: $10 • Maximum: $10,000 per transaction
                        </p>
                      </div>

                      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Exchange Rate</span>
                          <span className="font-semibold">1 USD = {selectedCorridor?.rate} {formData.country === 'Nigeria' ? 'NGN' : 'local'}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Transaction Fee ({selectedCorridor?.fee}%)</span>
                          <span className="font-semibold">${feeAmount.toFixed(2)}</span>
                        </div>
                        <div className="pt-2 border-t border-blue-200 flex justify-between">
                          <span className="font-semibold text-gray-900">Recipient Receives</span>
                          <span className="font-bold text-xl text-purple-600">
                            {receiveAmount.toLocaleString()} {formData.country === 'Nigeria' ? 'NGN' : 'local'}
                          </span>
                        </div>
                      </div>
                    </>
                  )}

                  {step === 2 && (
                    <>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Recipient Name
                        </label>
                        <input
                          type="text"
                          value={formData.recipientName}
                          onChange={(e) => setFormData({...formData, recipientName: e.target.value})}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                          placeholder="John Doe"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          value={formData.recipientPhone}
                          onChange={(e) => setFormData({...formData, recipientPhone: e.target.value})}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                          placeholder="+234 xxx xxx xxxx"
                          required
                        />
                      </div>

                      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 flex items-start space-x-3">
                        <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
                        <div className="text-sm text-yellow-800">
                          <p className="font-semibold mb-1">Verify Recipient Information</p>
                          <p>Please double-check the recipient's details. Transactions cannot be reversed once confirmed.</p>
                        </div>
                      </div>
                    </>
                  )}

                  {step === 3 && (
                    <>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-4">
                          Select Delivery Method
                        </label>
                        <div className="space-y-3">
                          <label className="flex items-center p-4 border-2 border-purple-600 bg-purple-50 rounded-lg cursor-pointer">
                            <input
                              type="radio"
                              name="method"
                              value="mobile"
                              checked={formData.method === 'mobile'}
                              onChange={(e) => setFormData({...formData, method: e.target.value})}
                              className="mr-4"
                            />
                            <div className="flex-1">
                              <div className="flex items-center justify-between">
                                <div>
                                  <div className="font-semibold text-gray-900">Mobile Money</div>
                                  <div className="text-sm text-gray-600">Instant delivery to phone</div>
                                </div>
                                <div className="text-right">
                                  <div className="text-sm font-semibold text-purple-600">Recommended</div>
                                  <div className="text-xs text-gray-500">0.3% fee</div>
                                </div>
                              </div>
                            </div>
                          </label>

                          <label className="flex items-center p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-gray-300">
                            <input
                              type="radio"
                              name="method"
                              value="bank"
                              checked={formData.method === 'bank'}
                              onChange={(e) => setFormData({...formData, method: e.target.value})}
                              className="mr-4"
                            />
                            <div className="flex-1">
                              <div className="flex items-center justify-between">
                                <div>
                                  <div className="font-semibold text-gray-900">Bank Transfer</div>
                                  <div className="text-sm text-gray-600">Direct to bank account</div>
                                </div>
                                <div className="text-right">
                                  <div className="text-sm text-gray-500">1-3 hours</div>
                                  <div className="text-xs text-gray-500">0.5% fee</div>
                                </div>
                              </div>
                            </div>
                          </label>
                        </div>
                      </div>

                      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                        <h4 className="font-semibold text-green-900 mb-2">Transaction Summary</h4>
                        <div className="space-y-1 text-sm text-green-800">
                          <div className="flex justify-between">
                            <span>You send:</span>
                            <span className="font-semibold">${sendAmount.toFixed(2)} USD</span>
                          </div>
                          <div className="flex justify-between">
                            <span>{formData.recipientName || 'Recipient'} receives:</span>
                            <span className="font-semibold">{receiveAmount.toLocaleString()} {formData.country === 'Nigeria' ? 'NGN' : 'local'}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Delivery:</span>
                            <span className="font-semibold capitalize">{formData.method === 'mobile' ? 'Instant' : '1-3 hours'}</span>
                          </div>
                        </div>
                      </div>
                    </>
                  )}

                  <div className="flex space-x-4 pt-4">
                    {step > 1 && (
                      <button
                        type="button"
                        onClick={() => setStep(step - 1)}
                        className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        Back
                      </button>
                    )}
                    <button
                      type="submit"
                      className="flex-1 px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-lg hover:shadow-lg transition-all"
                    >
                      {step === 3 ? 'Confirm & Send' : 'Continue'}
                    </button>
                  </div>
                </form>
              </div>
            </div>

            {/* Side Panel */}
            <div className="space-y-6">
              {/* Benefits */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                <h3 className="font-bold text-gray-900 mb-4">Why Choose SolanaFi?</h3>
                <div className="space-y-4">
                  {[
                    { icon: <Zap className="h-5 w-5" />, title: 'Lightning Fast', desc: 'Instant to 3-hour delivery' },
                    { icon: <DollarSign className="h-5 w-5" />, title: 'Low Fees', desc: '44% cheaper than banks' },
                    { icon: <Globe className="h-5 w-5" />, title: '100+ Countries', desc: 'Global coverage' },
                    { icon: <Check className="h-5 w-5" />, title: 'Secure', desc: 'Bank-level security' },
                  ].map((benefit, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div className="p-2 bg-purple-100 rounded-lg text-purple-600">
                        {benefit.icon}
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900 text-sm">{benefit.title}</div>
                        <div className="text-xs text-gray-600">{benefit.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Support */}
              <div className="bg-gradient-to-br from-purple-600 to-blue-600 rounded-2xl p-6 text-white">
                <h3 className="font-bold mb-2">Need Help?</h3>
                <p className="text-sm text-purple-100 mb-4">
                  Our support team is available 24/7 to assist you with your transfer
                </p>
                <button className="w-full px-4 py-2 bg-white text-purple-600 font-semibold rounded-lg hover:bg-purple-50 transition-colors">
                  Contact Support
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
