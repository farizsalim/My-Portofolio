'use client';

import { useEffect, useRef, useState } from 'react';
import useLandingLanguageStore from '@/stores/useLandingLanguageStore';

const MAX_MESSAGE_LENGTH = 500;

const initialGreeting = {
  id: 'Halo! Tanya-tanya soal profil, keahlian, atau proyek di portofolio ini yuk.',
  en: 'Hi! Ask me anything about the profile, skills, or projects on this portfolio.',
};

export default function ChatWidget() {
  const lang = useLandingLanguageStore((state) => state.lang);
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorText, setErrorText] = useState('');
  const scrollRef = useRef(null);

  useEffect(() => {
    if (isOpen && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen, loading]);

  const sendMessage = async () => {
    const trimmed = input.trim();
    if (!trimmed || loading) return;

    if (trimmed.length > MAX_MESSAGE_LENGTH) {
      setErrorText(
        lang === 'id'
          ? `Pesan maksimal ${MAX_MESSAGE_LENGTH} karakter.`
          : `Message must be under ${MAX_MESSAGE_LENGTH} characters.`
      );
      return;
    }

    setErrorText('');
    const nextMessages = [...messages, { role: 'user', text: trimmed }];
    setMessages(nextMessages);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          history: nextMessages.slice(-16),
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setErrorText(data?.error || (lang === 'id' ? 'Gagal mengirim pesan.' : 'Failed to send message.'));
        return;
      }

      setMessages((current) => [...current, { role: 'model', text: data.reply || '' }]);
    } catch {
      setErrorText(lang === 'id' ? 'Koneksi bermasalah. Coba lagi.' : 'Connection issue. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      sendMessage();
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-label={isOpen ? (lang === 'id' ? 'Tutup chat' : 'Close chat') : (lang === 'id' ? 'Buka chat' : 'Open chat')}
        className="fixed bottom-5 right-5 z-[1200] inline-flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-r from-cyan-300 to-sky-400 text-slate-950 shadow-[0_16px_34px_-14px_rgba(94,234,212,0.85)] transition hover:brightness-105"
      >
        <i className={`fas ${isOpen ? 'fa-xmark' : 'fa-comment-dots'} text-xl`} />
      </button>

      {isOpen ? (
        <div className="fixed bottom-24 right-5 z-[1200] flex h-[70vh] max-h-[520px] w-[92vw] max-w-[380px] flex-col overflow-hidden rounded-3xl border border-white/10 bg-slate-950/95 shadow-2xl shadow-slate-950/70 backdrop-blur-xl">
          <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-cyan-400/15 text-cyan-200">
              <i className="fas fa-robot text-sm" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-slate-100">
                {lang === 'id' ? 'Asisten Portofolio' : 'Portfolio Assistant'}
              </p>
              <p className="truncate text-[11px] text-slate-400">Gemini AI</p>
            </div>
          </div>

          <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
            <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-white/[0.06] px-3 py-2 text-sm text-slate-100">
              {initialGreeting[lang] || initialGreeting.id}
            </div>

            {messages.map((msg, index) => (
              <div
                key={index}
                className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-3 py-2 text-sm ${
                  msg.role === 'user'
                    ? 'ml-auto rounded-tr-sm bg-gradient-to-r from-cyan-300 to-sky-400 text-slate-950'
                    : 'rounded-tl-sm bg-white/[0.06] text-slate-100'
                }`}
              >
                {msg.text}
              </div>
            ))}

            {loading ? (
              <div className="max-w-[60%] rounded-2xl rounded-tl-sm bg-white/[0.06] px-3 py-2 text-sm text-slate-400">
                <i className="fas fa-ellipsis animate-pulse" />
              </div>
            ) : null}
          </div>

          {errorText ? (
            <div className="border-t border-rose-400/20 bg-rose-500/10 px-4 py-2 text-[11px] text-rose-200">
              {errorText}
            </div>
          ) : null}

          <div className="flex items-end gap-2 border-t border-white/10 p-3">
            <textarea
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={handleKeyDown}
              maxLength={MAX_MESSAGE_LENGTH}
              rows={1}
              placeholder={lang === 'id' ? 'Tulis pertanyaan...' : 'Type a question...'}
              className="max-h-24 flex-1 resize-none rounded-2xl border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-slate-100 outline-none placeholder:text-slate-500 focus:border-cyan-300/50"
            />
            <button
              type="button"
              onClick={sendMessage}
              disabled={loading || !input.trim()}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-cyan-300 to-sky-400 text-slate-950 transition disabled:cursor-not-allowed disabled:opacity-50"
              aria-label={lang === 'id' ? 'Kirim' : 'Send'}
            >
              <i className="fas fa-paper-plane text-sm" />
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}
