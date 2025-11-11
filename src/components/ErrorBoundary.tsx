import React from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';

const serializeError = (error: any) => {
  if (error instanceof Error) {
    return error.message + '\n' + error.stack;
  }
  return JSON.stringify(error, null, 2);
};

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; error: any; errorId: string }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, error: null, errorId: '' };
  }

  static getDerivedStateFromError(error: any) {
    // Generate a unique error ID for tracking
    const errorId = Math.random().toString(36).substring(2, 15);
    return { hasError: true, error, errorId };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    // Log the error for debugging
    console.error('ErrorBoundary caught an error:', error, errorInfo);
    
    // Check for metadata error specifically
    if (error.message.includes('metadata') || error.message.includes('Cannot read properties of undefined')) {
      console.warn('Detected metadata access error - likely wallet extension conflict');
    }
  }

  handleRetry = () => {
    this.setState({ hasError: false, error: null, errorId: '' });
  };

  handleRefresh = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      const isMetadataError = this.state.error?.message?.includes('metadata') || 
                             this.state.error?.message?.includes('Cannot read properties of undefined');

      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-6">
            <div className="text-center mb-6">
              <AlertCircle className="h-16 w-16 text-red-500 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                {isMetadataError ? 'Wallet Connection Issue' : 'Something went wrong'}
              </h2>
              <p className="text-gray-600">
                {isMetadataError 
                  ? 'There seems to be a wallet extension conflict. Try refreshing the page or disconnecting any wallet extensions.'
                  : 'An unexpected error occurred. Please try refreshing the page.'
                }
              </p>
            </div>
            
            <div className="space-y-3">
              <button
                onClick={this.handleRetry}
                className="w-full bg-purple-600 text-white py-2 px-4 rounded-lg hover:bg-purple-700 flex items-center justify-center space-x-2"
              >
                <RefreshCw className="h-4 w-4" />
                <span>Try Again</span>
              </button>
              
              <button
                onClick={this.handleRefresh}
                className="w-full bg-gray-200 text-gray-800 py-2 px-4 rounded-lg hover:bg-gray-300"
              >
                Refresh Page
              </button>
            </div>

            {process.env.NODE_ENV === 'development' && (
              <details className="mt-4">
                <summary className="cursor-pointer text-sm text-gray-500 hover:text-gray-700">
                  Error Details (Development)
                </summary>
                <pre className="mt-2 text-xs text-red-600 bg-red-50 p-2 rounded overflow-auto max-h-32">
                  {serializeError(this.state.error)}
                </pre>
                <p className="text-xs text-gray-500 mt-2">Error ID: {this.state.errorId}</p>
              </details>
            )}
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}