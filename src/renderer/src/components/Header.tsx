import React, { useState } from 'react';
import { Copy, PlusCircle, Moon, Sun, Check } from 'lucide-react';
import { useMail } from '../context/MailContext';

export const Header: React.FC = () => {
  const { account, generateNewAccount, refreshing } = useMail();
  const [copied, setCopied] = useState(false);
  const [isDark, setIsDark] = useState(document.documentElement.classList.contains('dark'));

  const copyToClipboard = () => {
    if (account?.address) {
      navigator.clipboard.writeText(account.address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const toggleDarkMode = () => {
    const next = !isDark;
    setIsDark(next);
    if (next) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  return (
    <header className="h-16 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-6 bg-white dark:bg-slate-950 shrink-0">
      <div className="flex items-center space-x-4 overflow-hidden">
        <div className="flex flex-col">
          <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">Your Temporary Email</span>
          <div className="flex items-center space-x-2">
            <h1 className="text-lg font-bold truncate max-w-[200px] sm:max-w-md">
              {account?.address || 'Generating...'}
            </h1>
            <button 
              onClick={copyToClipboard}
              className="p-1.5 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 transition-colors"
              title="Copy to clipboard"
            >
              {copied ? <Check size={16} className="text-green-500" /> : <Copy size={16} />}
            </button>
          </div>
        </div>
      </div>

      <div className="flex items-center space-x-2">
        <button
          onClick={() => generateNewAccount()}
          disabled={refreshing}
          className="flex items-center space-x-2 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors text-sm font-medium disabled:opacity-50"
        >
          <PlusCircle size={16} />
          <span className="hidden sm:inline">New Address</span>
        </button>
        
        <div className="w-px h-6 bg-slate-200 dark:bg-slate-800 mx-1" />
        
        <button
          onClick={toggleDarkMode}
          className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-600 dark:text-slate-400"
        >
          {isDark ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>
    </header>
  );
};
