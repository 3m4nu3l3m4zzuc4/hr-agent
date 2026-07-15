"use client";

import { Clipboard, RotateCcw, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { USE_MOCK_DATA } from "@/config/app";
import { chatService } from "@/lib/chat/mock-service";
import { suggestedQuestions } from "@/lib/chat/responses";
import type { ChatMessage } from "@/types/chat";
import { MarkdownMessage } from "@/components/markdown/MarkdownMessage";
import { ChatComposer } from "./ChatComposer";

const createId = () => `${Date.now()}-${Math.random().toString(36).slice(2)}`;

export function ChatApp() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastMessage, setLastMessage] = useState<string | null>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, isLoading, error]);

  const send = async (text: string) => {
    const content = text.trim();
    if (!content || isLoading) return;

    const userMessage: ChatMessage = { id: createId(), role: "user", content, createdAt: new Date() };
    const history = [...messages, userMessage];
    setMessages(history);
    setInput("");
    setError(null);
    setIsLoading(true);
    setLastMessage(content);

    try {
      const response = await chatService.sendMessage(content, history);
      setMessages((current) => [
        ...current,
        { id: createId(), role: "assistant", content: response.message, createdAt: new Date() },
      ]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Si è verificato un errore inatteso.");
    } finally {
      setIsLoading(false);
    }
  };

  const reset = () => {
    setMessages([]);
    setInput("");
    setError(null);
    setLastMessage(null);
  };

  return (
    <div className="flex min-h-dvh flex-col bg-[#f8f4ee] text-stone-950">
      <header className="sticky top-0 z-20 border-b border-stone-200/80 bg-[#f8f4ee]/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 md:px-8">
          <div>
            <p className="font-serif text-xl tracking-tight md:text-2xl">Studio Campo | HR Genie</p>
            <p className="mt-1 text-xs uppercase tracking-[0.28em] text-stone-500">Assistente HR</p>
          </div>
          <button onClick={reset} className="rounded-full border border-stone-300 px-4 py-2 text-sm transition hover:border-amber-900 hover:text-amber-900 focus:outline-none focus:ring-2 focus:ring-amber-800 focus:ring-offset-2">
            Nuova conversazione
          </button>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-4 py-8 md:px-8 md:py-12">
        {messages.length === 0 ? (
          <section className="grid flex-1 content-center gap-10 py-10">
            <div className="max-w-3xl">
              <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white/60 px-4 py-2 text-sm text-stone-600">
                <Sparkles className="size-4 text-amber-800" /> Mock locale {USE_MOCK_DATA ? "attivo" : "disattivo"}
              </div>
              <h1 className="font-serif text-5xl leading-[0.98] tracking-tight text-stone-950 md:text-7xl">Come posso aiutarti con la gestione del personale?</h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-stone-600">Consulta dati, costi, ferie e informazioni sul personale attraverso un’unica conversazione.</p>
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              {suggestedQuestions.map((question) => (
                <button key={question} onClick={() => send(question)} className="group rounded-3xl border border-stone-200 bg-white/70 p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-amber-900/50 hover:bg-white focus:outline-none focus:ring-2 focus:ring-amber-800 focus:ring-offset-2">
                  <span className="block text-base font-medium text-stone-900">{question}</span>
                  <span className="mt-3 block h-px w-12 bg-amber-900/40 transition group-hover:w-20" />
                </button>
              ))}
            </div>
          </section>
        ) : (
          <section className="space-y-7" aria-live="polite">
            {messages.map((message) => (
              <article key={message.id} className={message.role === "user" ? "ml-auto max-w-2xl" : "max-w-4xl"}>
                <div className={message.role === "user" ? "rounded-3xl bg-stone-950 px-5 py-4 text-white" : "rounded-3xl border border-stone-200 bg-white/80 px-5 py-5 shadow-sm"}>
                  {message.role === "assistant" ? <MarkdownMessage content={message.content} /> : <p className="leading-7">{message.content}</p>}
                </div>
                {message.role === "assistant" && (
                  <button onClick={() => navigator.clipboard.writeText(message.content)} className="mt-2 inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs text-stone-500 transition hover:bg-white hover:text-stone-900 focus:outline-none focus:ring-2 focus:ring-amber-800">
                    <Clipboard className="size-3.5" /> Copia risposta
                  </button>
                )}
              </article>
            ))}
            {isLoading && <div className="max-w-4xl rounded-3xl border border-stone-200 bg-white/80 px-5 py-5 text-stone-600 shadow-sm">Sto consultando i dati HR…</div>}
            {error && <div className="max-w-4xl rounded-3xl border border-red-200 bg-red-50 px-5 py-5 text-red-900"><p>{error}</p><button onClick={() => lastMessage && send(lastMessage)} className="mt-3 inline-flex items-center gap-2 rounded-full border border-red-300 px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-red-400"><RotateCcw className="size-4" /> Riprova</button></div>}
            <div ref={endRef} />
          </section>
        )}
      </main>
      <ChatComposer value={input} disabled={isLoading} onChange={setInput} onSubmit={() => send(input)} />
    </div>
  );
}
