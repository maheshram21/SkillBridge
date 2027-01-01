import React, { useState } from 'react';
import {
  Sparkles,
  X,
  Send,
  Bot,
  User,
  RefreshCw,
  HelpCircle,
  Lightbulb,
} from 'lucide-react';
import { StudentProfile } from '../../types';

interface AIAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  student: StudentProfile;
  onNavigate: (view: string) => void;
}

export const AIAssistantModal: React.FC<AIAssistantModalProps> = ({
  isOpen,
  onClose,
  student,
  onNavigate,
}) => {
  const [input, setInput] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [messages, setMessages] = useState<
    { sender: 'ai' | 'user'; text: string }[]
  >([
    {
      sender: 'ai',
      text: `Hello ${student.name}! I am your SkillBridge AI Career & Skill Advisor. I have analyzed your continuous Skill DNA (78/100) and target role (${student.targetRole}). How can I help you today?`,
    },
  ]);

  if (!isOpen) return null;

  const quickPrompts = [
    'What skills am I missing for an AI Engineer role?',
    'Which internship should I apply for right now?',
    'How can I improve my placement readiness?',
    'What should I learn this week?',
  ];

  const handleSend = async (messageText?: string) => {
    const query = messageText || input;
    if (!query.trim() || isLoading) return;

    const newMsgs = [...messages, { sender: 'user' as const, text: query }];
    setMessages(newMsgs);
    setInput('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/gemini/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: query,
          studentContext: {
            name: student.name,
            targetRole: student.targetRole,
            skillDNAScore: student.skillDNAScore,
            skills: student.skills,
            criticalGaps: ['Deep Learning (25%)', 'Cloud Computing (32%)'],
          },
        }),
      });

      const data = await res.json();
      setMessages([
        ...newMsgs,
        {
          sender: 'ai',
          text: data.reply || 'Your highest priority gap is Deep Learning (25%) and Cloud Computing (32%). Progressing through Week 2 and Week 3 of your Roadmap will boost your readiness above 85%.',
        },
      ]);
    } catch {
      setMessages([
        ...newMsgs,
        {
          sender: 'ai',
          text: `Based on your verified profile, your top matching opportunity is NexGen AI Labs (91% Match). To increase your readiness from 78% to 86%, complete your Week 3 Neural Networks module and build a PyTorch project.`,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end p-4 sm:p-6 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
      <div className="w-full max-w-lg h-[640px] rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-4 bg-gradient-to-r from-indigo-900 via-indigo-950 to-slate-900 text-white">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-xl bg-indigo-500/30 flex items-center justify-center text-indigo-300 border border-indigo-400/30">
              <Bot className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold flex items-center gap-1.5">
                SkillBridge AI Assistant
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              </h3>
              <p className="text-[11px] text-slate-300">Powered by Google Gemini 2.5</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 rounded-lg transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Message stream */}
        <div className="flex-1 p-4 overflow-y-auto space-y-3.5 text-xs">
          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`flex gap-2.5 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {m.sender === 'ai' && (
                <div className="h-7 w-7 rounded-full bg-indigo-100 dark:bg-indigo-900/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0 mt-0.5">
                  <Bot className="h-4 w-4" />
                </div>
              )}

              <div
                className={`max-w-[85%] rounded-2xl p-3.5 leading-relaxed ${
                  m.sender === 'user'
                    ? 'bg-indigo-600 text-white font-medium'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200'
                }`}
              >
                {m.text}
              </div>

              {m.sender === 'user' && (
                <div className="h-7 w-7 rounded-full bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 flex items-center justify-center shrink-0 mt-0.5">
                  <User className="h-4 w-4" />
                </div>
              )}
            </div>
          ))}

          {isLoading && (
            <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 text-xs p-2">
              <RefreshCw className="h-4 w-4 animate-spin" />
              <span>Analyzing Skill DNA with Gemini...</span>
            </div>
          )}
        </div>

        {/* Quick Prompts */}
        <div className="p-3 border-t border-slate-100 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-850">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-400 mb-2">
            <Lightbulb className="h-3.5 w-3.5 text-amber-500" />
            Suggested Questions:
          </div>
          <div className="flex flex-wrap gap-1.5">
            {quickPrompts.map((qp, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(qp)}
                className="rounded-lg bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 px-2.5 py-1 text-[11px] text-slate-700 dark:text-slate-300 transition-colors text-left"
              >
                {qp}
              </button>
            ))}
          </div>
        </div>

        {/* Input Bar */}
        <div className="p-3 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask about your skill gaps, roadmap, or job matches..."
            className="flex-1 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500"
          />
          <button
            onClick={() => handleSend()}
            disabled={!input.trim() || isLoading}
            className="rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 text-white p-2.5 text-xs font-semibold shadow-sm transition-colors"
          >
            <Send className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
