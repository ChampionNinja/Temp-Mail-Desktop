import React from 'react';
import { MailProvider, useMail } from './context/MailContext';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { EmailView } from './components/EmailView';
import { RefreshCw, AlertCircle } from 'lucide-react';

const MainLayout: React.FC = () => {
  const { loading, error, generateNewAccount } = useMail();

  if (loading) {
    return (
      <div className="h-screen w-screen flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-400">
        <RefreshCw size={48} className="animate-spin mb-4 text-blue-500" />
        <p className="text-lg font-medium">Initializing your temporary email...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="h-screen w-screen flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-950 p-8 text-center">
        <AlertCircle size={64} className="text-red-500 mb-4" />
        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200">Something went wrong</h2>
        <p className="text-slate-500 mt-2 max-w-md">{error}</p>
        <button 
          onClick={() => generateNewAccount()}
          className="mt-6 px-6 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors font-bold"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col overflow-hidden bg-white dark:bg-slate-950">
      <Header />
      <div className="flex-1 flex overflow-hidden">
        <Sidebar />
        <EmailView />
      </div>
    </div>
  );
};

function App() {
  return (
    <MailProvider>
      <MainLayout />
    </MailProvider>
  );
}

export default App;
