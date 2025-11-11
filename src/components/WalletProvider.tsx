import { FC, useMemo, ReactNode, useEffect, useState } from 'react';
import { WalletAdapterNetwork } from '@solana/wallet-adapter-base';
import { ConnectionProvider, WalletProvider as SolanaWalletProvider } from '@solana/wallet-adapter-react';
import { WalletModalProvider } from '@solana/wallet-adapter-react-ui';
import { PhantomWalletAdapter } from '@solana/wallet-adapter-phantom';
import { SolflareWalletAdapter } from '@solana/wallet-adapter-solflare';
import { clusterApiUrl } from '@solana/web3.js';

// Import wallet adapter CSS
import '@solana/wallet-adapter-react-ui/styles.css';

// Type declaration for chrome extension
declare global {
  interface Window {
    chrome?: {
      extension?: {
        getURL?: (path: string) => string;
      };
    };
  }
}

interface WalletProviderProps {
  children: ReactNode;
}

export const WalletProvider: FC<WalletProviderProps> = ({ children }) => {
  // Use devnet for demo
  const network = WalletAdapterNetwork.Devnet;
  const endpoint = useMemo(() => clusterApiUrl(network), [network]);

  const [isReady, setIsReady] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Initialize wallets with error handling
  const wallets = useMemo(() => {
    try {
      const walletList = [
        new PhantomWalletAdapter(),
        new SolflareWalletAdapter(),
      ];
      
      // Add error handling for wallet initialization
      walletList.forEach(wallet => {
        if (wallet && typeof wallet.connect === 'function') {
          wallet.on('error', (error) => {
            console.warn('Wallet error:', error);
          });
        }
      });
      
      setIsReady(true);
      return walletList;
    } catch (err) {
      console.error('Wallet initialization error:', err);
      setError(err instanceof Error ? err.message : 'Unknown wallet error');
      return [];
    }
  }, []);

  useEffect(() => {
    // Check for extension conflicts
    const checkExtensions = () => {
      // Check for MetaMask or other wallet extensions that might conflict
      if (typeof window !== 'undefined') {
        const extensions = ['nkbihfbeogaeaoehlefnkodbefgpgknn', 'ejbalbakoplchlghecedalmejlgmrmki'];
        const hasConflictingExtension = extensions.some(ext => 
          window.chrome?.extension?.getURL('').includes(ext)
        );
        
        if (hasConflictingExtension) {
          console.warn('Potential wallet extension conflict detected');
        }
      }
    };

    checkExtensions();
  }, []);

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Wallet Error</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <button 
            onClick={() => window.location.reload()} 
            className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (!isReady) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Initializing wallet...</p>
        </div>
      </div>
    );
  }

  return (
    <ConnectionProvider endpoint={endpoint}>
      <SolanaWalletProvider 
        wallets={wallets} 
        autoConnect={false}
        onError={(error) => {
          console.error('Wallet provider error:', error);
          setError(error.message);
        }}
      >
        <WalletModalProvider>
          {children}
        </WalletModalProvider>
      </SolanaWalletProvider>
    </ConnectionProvider>
  );
};
