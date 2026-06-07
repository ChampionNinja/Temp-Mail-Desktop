import React from 'react';
import { Mail, Trash2, RefreshCw } from 'lucide-react';
import { useMail } from '../context/MailContext';
import { formatDistanceToNow } from 'date-fns';
import { cn } from '../lib/utils';

export const Sidebar: React.FC = () => {
  const { messages, selectedMessage, selectMessage, deleteMessage, refreshing } = useMail();

  return (
    <aside className="w-80 border-r border-slate-200 dark:border-slate-800 flex flex-col bg-slate-50 dark:bg-slate-900 shrink-0 h-full overflow-hidden">
      <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center">
        <h2 className="font-bold text-slate-700 dark:text-slate-300">Inbox</h2>
        <div className="flex items-center space-x-2">
           {refreshing && <RefreshCw size={14} className="animate-spin text-blue-500" />}
           <span className="text-xs text-slate-400 font-medium">{messages.length} messages</span>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto custom-scrollbar">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full p-8 text-center text-slate-400">
            <Mail size={48} className="mb-4 opacity-20" />
            <p className="text-sm font-medium">Waiting for incoming emails...</p>
            <p className="text-xs mt-1">Inbox refreshes automatically every 5s</p>
          </div>
        ) : (
          <ul className="divide-y divide-slate-200 dark:divide-slate-800">
            {messages.map((msg) => (
              <li key={msg.id} className="group relative">
                <button
                  onClick={() => selectMessage(msg.id)}
                  className={cn(
                    "w-full text-left p-4 hover:bg-white dark:hover:bg-slate-800 transition-colors flex flex-col space-y-1",
                    selectedMessage?.id === msg.id ? "bg-white dark:bg-slate-800 ring-1 ring-inset ring-blue-500/50" : "",
                    !msg.seen && "font-bold"
                  )}
                >
                  <div className="flex justify-between items-start">
                    <span className={cn("text-xs truncate max-w-[150px]", msg.seen ? "text-slate-500" : "text-blue-600")}>
                      {msg.from.name || msg.from.address.split('@')[0]}
                    </span>
                    <span className="text-[10px] text-slate-400 whitespace-nowrap">
                      {formatDistanceToNow(new Date(msg.createdAt), { addSuffix: true })}
                    </span>
                  </div>
                  <h3 className="text-sm line-clamp-1 text-slate-800 dark:text-slate-200">{msg.subject || '(No Subject)'}</h3>
                  <p className="text-xs line-clamp-2 text-slate-500 dark:text-slate-400 font-normal">{msg.intro}</p>
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteMessage(msg.id);
                  }}
                  className="absolute right-2 bottom-2 p-1.5 text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                  title="Delete message"
                >
                  <Trash2 size={14} />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </aside>
  );
};
