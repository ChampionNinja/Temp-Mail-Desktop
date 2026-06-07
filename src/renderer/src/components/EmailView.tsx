import React, { useMemo, useState } from 'react';
import { User, Clock, Copy, Check } from 'lucide-react';
import { useMail } from '../context/MailContext';
import { format } from 'date-fns';
import DOMPurify from 'dompurify';
import { detectOTPs } from '../lib/utils';

export const EmailView: React.FC = () => {
  const { selectedMessage } = useMail();
  const [copiedOtp, setCopiedOtp] = useState<string | null>(null);

  const sanitizedHtml = useMemo(() => {
    if (!selectedMessage?.html) return '';
    
    // Add target="_blank" to all links
    DOMPurify.addHook('afterSanitizeAttributes', function (node) {
      if ('target' in node) {
        node.setAttribute('target', '_blank');
        node.setAttribute('rel', 'noopener noreferrer');
      }
    });

    return DOMPurify.sanitize(selectedMessage.html[0]);
  }, [selectedMessage]);

  const otps = useMemo(() => {
    if (!selectedMessage) return [];
    const textToSearch = `${selectedMessage.subject} ${selectedMessage.text || ''} ${selectedMessage.intro}`;
    return detectOTPs(textToSearch);
  }, [selectedMessage]);

  const copyOtp = (otp: string) => {
    navigator.clipboard.writeText(otp);
    setCopiedOtp(otp);
    setTimeout(() => setCopiedOtp(null), 2000);
  };

  if (!selectedMessage) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-8 text-center bg-white dark:bg-slate-950">
        <div className="w-20 h-20 rounded-full bg-slate-50 dark:bg-slate-900 flex items-center justify-center mb-4">
          <User size={40} className="text-slate-300 dark:text-slate-700" />
        </div>
        <h2 className="text-xl font-bold text-slate-700 dark:text-slate-300">Select an email to read</h2>
        <p className="text-slate-500 max-w-sm mt-2">New messages will appear in your inbox as they arrive.</p>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-white dark:bg-slate-950 overflow-hidden h-full">
      <div className="p-6 border-b border-slate-200 dark:border-slate-800 space-y-4 shrink-0">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white leading-tight">
          {selectedMessage.subject || '(No Subject)'}
        </h2>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 font-bold uppercase">
              {(selectedMessage.from.name || selectedMessage.from.address).charAt(0)}
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-bold text-slate-900 dark:text-slate-200">{selectedMessage.from.name || 'Unknown Sender'}</span>
                <span className="text-sm text-slate-500">&lt;{selectedMessage.from.address}&gt;</span>
              </div>
              <div className="flex items-center text-xs text-slate-400 mt-0.5">
                <Clock size={12} className="mr-1" />
                <span>{format(new Date(selectedMessage.createdAt), 'MMMM d, yyyy • h:mm a')}</span>
              </div>
            </div>
          </div>
        </div>

        {otps.length > 0 && (
          <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-900/30 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center space-x-3">
              <div className="bg-blue-600 text-white p-2 rounded-lg font-bold text-xs uppercase tracking-tighter">OTP DETECTED</div>
              <p className="text-sm font-medium text-blue-800 dark:text-blue-300">We found a verification code in this email.</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {otps.map((otp) => (
                <button
                  key={otp}
                  onClick={() => copyOtp(otp)}
                  className="flex items-center space-x-2 px-3 py-1.5 bg-white dark:bg-slate-800 border border-blue-200 dark:border-blue-800 rounded-lg hover:border-blue-400 transition-all group"
                >
                  <span className="font-mono text-lg font-bold text-blue-600 dark:text-blue-400 tracking-widest">{otp}</span>
                  {copiedOtp === otp ? <Check size={14} className="text-green-500" /> : <Copy size={14} className="text-slate-400 group-hover:text-blue-500" />}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="flex-1 overflow-y-auto p-6 bg-slate-50/30 dark:bg-slate-900/10 custom-scrollbar">
        <div className="max-w-4xl mx-auto bg-white dark:bg-slate-950 shadow-sm border border-slate-200 dark:border-slate-800 rounded-2xl p-6 min-h-[400px]">
          {selectedMessage.html ? (
            <div 
              className="prose dark:prose-invert max-w-none email-content"
              dangerouslySetInnerHTML={{ __html: sanitizedHtml }} 
            />
          ) : (
            <div className="whitespace-pre-wrap font-sans text-slate-700 dark:text-slate-300">
              {selectedMessage.text || selectedMessage.intro}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
