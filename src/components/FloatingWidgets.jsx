import { useState } from 'react';
import {
  MessageSquare,
  ChevronDown,
  Send,
  X,
} from 'lucide-react';

export default function FloatingWidgets() {
  const [chatOpen, setChatOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 1,
      from: 'bot',
      text: 'Xin chào! Tôi là trợ lý AI của Skill Lens Lab. Bạn muốn phân tích xu hướng kỹ năng hay ngành nghề nào?',
    },
  ]);

  const handleSend = (e) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;

    const userMsg = { id: Date.now(), from: 'user', text: trimmed };
    const botReply = {
      id: Date.now() + 1,
      from: 'bot',
      text: 'Dựa trên dữ liệu 2025–2026, IT & Công nghệ (+35.1%) và Logistics & XNK (+26.8%) đang dẫn đầu nhu cầu tuyển dụng. Bạn có thể chuyển Kỳ báo cáo sang Q2/2026 để xem biểu đồ kỹ năng thiếu hụt mẫu.',
    };
    setMessages((prev) => [...prev, userMsg, botReply]);
    setInput('');
  };

  return (
    <>
      {/* Bottom Right AI Chatbox styled after Relay */}
      <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
        {chatOpen && (
          <div className="w-[330px] overflow-hidden rounded-[26px] border border-[rgba(22,21,27,0.09)] bg-white shadow-2xl shadow-[rgba(40,30,80,0.22)] sm:w-[360px] animate-modal">
            <div className="flex items-center justify-between bg-[#16151B] px-5 py-3.5 text-white">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-gradient-to-tr from-[#3D8BFF] to-[#7B61FF]" />
                <span className="text-xs font-black">AI Chatbox — Skill Lens Lab</span>
              </div>
              <button
                type="button"
                onClick={() => setChatOpen(false)}
                className="rounded-full p-1 text-[#8E8A97] transition hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-72 space-y-2.5 overflow-y-auto bg-[#F5F3EF]/40 p-4 text-xs">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex ${
                    m.from === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  <div
                    className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                      m.from === 'user'
                        ? 'bg-[#16151B] text-white font-medium'
                        : 'border border-[rgba(22,21,27,0.08)] bg-white text-[#16151B] shadow-2xs'
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}
            </div>

            <form
              onSubmit={handleSend}
              className="flex items-center gap-2 border-t border-[rgba(22,21,27,0.08)] bg-white p-3"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Hỏi về kỹ năng, ngành nghề..."
                className="flex-1 rounded-full border border-[rgba(22,21,27,0.1)] bg-[#F5F3EF]/60 px-4 py-2 text-xs text-[#16151B] placeholder:text-[#8E8A97] focus:border-[#6A57F2] focus:bg-white focus:outline-none transition"
              />
              <button
                type="submit"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#16151B] text-white transition hover:bg-black"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </div>
        )}

        <button
          type="button"
          onClick={() => setChatOpen((prev) => !prev)}
          className="inline-flex items-center gap-2 rounded-full bg-[#16151B] px-5 py-2.5 text-xs font-black text-white shadow-xl shadow-black/15 transition hover:bg-black hover:scale-[1.02] active:scale-95"
        >
          <MessageSquare className="h-4 w-4 text-[#6A57F2]" />
          <span>AI Chatbox</span>
          <ChevronDown
            className={`h-3.5 w-3.5 transition-transform ${
              chatOpen ? 'rotate-180' : ''
            }`}
          />
        </button>
      </div>
    </>
  );
}
