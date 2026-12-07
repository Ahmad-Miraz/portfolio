"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { LoaderCircle, MessageCircle, Send, X } from "lucide-react";

type ChatLink = { label: string; href: string; download?: string };

type Message = {
  id: string;
  role: "user" | "bot";
  text: string;
  links?: ChatLink[];
  suggestions?: string[];
};

const INTRO: Message = {
  id: "intro",
  role: "bot",
  text: "Hi! I'm Miraj's portfolio assistant. Ask me about his experience, technical skills, projects, education or how to contact him — every answer comes straight from his CV.",
  suggestions: [
    "What is his experience?",
    "What are his technical skills?",
    "Tell me about his projects",
    "How can I contact him?",
  ],
};

let counter = 0;
function nextId() {
  counter += 1;
  return `m${counter}`;
}

function ChatLinkButton({ link }: { link: ChatLink }) {
  const className =
    "inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-800";

  if (link.href.startsWith("/")) {
    return (
      <Link href={link.href} className={className}>
        {link.label}
      </Link>
    );
  }

  const isHttp = link.href.startsWith("http");

  return (
    <a
      href={link.href}
      download={link.download}
      target={isHttp ? "_blank" : undefined}
      rel={isHttp ? "noreferrer noopener" : undefined}
      className={className}
    >
      {link.label}
    </a>
  );
}

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([INTRO]);
  const [input, setInput] = useState("");
  const [pending, setPending] = useState(false);

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => inputRef.current?.focus(), 60);
    return () => window.clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    const node = scrollRef.current;
    if (node) node.scrollTop = node.scrollHeight;
  }, [messages, pending, open]);

  const send = async (raw: string) => {
    const text = raw.trim();
    if (!text || pending) return;

    setMessages((prev) => [...prev, { id: nextId(), role: "user", text }]);
    setInput("");
    setPending(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
        reply?: { text?: string; links?: ChatLink[]; suggestions?: string[] };
      };

      if (!response.ok || !data.ok || !data.reply?.text) {
        throw new Error(data.error ?? "I couldn't answer that right now.");
      }

      setMessages((prev) => [
        ...prev,
        {
          id: nextId(),
          role: "bot",
          text: data.reply!.text!,
          links: data.reply?.links,
          suggestions: data.reply?.suggestions,
        },
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          id: nextId(),
          role: "bot",
          text:
            error instanceof Error
              ? error.message
              : "Something went wrong. Please try again in a moment.",
        },
      ]);
    } finally {
      setPending(false);
    }
  };

  const lastBot = [...messages].reverse().find((message) => message.role === "bot");
  const suggestions = lastBot?.suggestions?.slice(0, 4) ?? [];

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls="portfolio-chat"
        className="no-print fixed bottom-5 right-4 z-[60] inline-flex items-center gap-2 rounded-full bg-sky-600 px-4 py-3.5 text-sm font-semibold text-white shadow-lg shadow-sky-600/30 transition hover:bg-sky-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 dark:bg-sky-500 dark:text-slate-950 dark:shadow-sky-500/25 dark:hover:bg-sky-400 sm:right-6"
      >
        {open ? (
          <X className="h-5 w-5" aria-hidden="true" />
        ) : (
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
        )}
        <span className="hidden sm:inline">{open ? "Close chat" : "Ask about Miraj"}</span>
        <span className="sr-only">{open ? "Close chat" : "Open chat with Miraj's assistant"}</span>
      </button>

      {open && (
        <div
          id="portfolio-chat"
          role="dialog"
          aria-label="Chat about Md. Miraj Hossain"
          className="no-print fixed bottom-24 right-4 z-[60] flex h-[min(30rem,calc(100dvh-8rem))] w-[min(23rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-950 sm:right-6"
        >
          <div className="flex items-start justify-between gap-3 border-b border-slate-200 px-4 py-3 dark:border-slate-800">
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <div>
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  Miraj&apos;s Assistant
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Answers from his CV only
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="rounded-lg p-1.5 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div
            ref={scrollRef}
            role="log"
            aria-live="polite"
            aria-atomic="false"
            className="flex-1 space-y-3 overflow-y-auto px-4 py-4"
          >
            {messages.map((message) => (
              <div key={message.id}>
                <div
                  className={`max-w-[88%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                    message.role === "user"
                      ? "ml-auto bg-sky-600 text-white dark:bg-sky-500 dark:text-slate-950"
                      : "bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-100"
                  }`}
                >
                  {message.text}
                </div>
                {message.links && message.links.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {message.links.map((link) => (
                      <ChatLinkButton key={`${message.id}-${link.label}`} link={link} />
                    ))}
                  </div>
                )}
              </div>
            ))}

            {pending && (
              <div className="flex max-w-[88%] items-center gap-1 rounded-2xl bg-slate-100 px-3.5 py-3 dark:bg-slate-800">
                <span className="sr-only">Assistant is typing…</span>
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400 [animation-delay:-0.3s] dark:bg-slate-500" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400 [animation-delay:-0.15s] dark:bg-slate-500" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400 dark:bg-slate-500" />
              </div>
            )}
          </div>

          {suggestions.length > 0 && !pending && (
            <div className="flex flex-wrap gap-1.5 border-t border-slate-200 px-4 py-2.5 dark:border-slate-800">
              {suggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() => send(suggestion)}
                  className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-600 transition hover:border-sky-300 hover:text-sky-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-sky-500/50 dark:hover:text-sky-300"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          )}

          <form
            onSubmit={(event) => {
              event.preventDefault();
              void send(input);
            }}
            className="flex items-center gap-2 border-t border-slate-200 p-3 dark:border-slate-800"
          >
            <label htmlFor="chat-input" className="sr-only">
              Ask a question about Md. Miraj Hossain
            </label>
            <input
              ref={inputRef}
              id="chat-input"
              type="text"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask about experience, skills…"
              autoComplete="off"
              maxLength={300}
              className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-sky-500 focus:bg-white dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:placeholder-slate-500 dark:focus:border-sky-500 dark:focus:bg-slate-900"
            />
            <button
              type="submit"
              disabled={pending || input.trim() === ""}
              aria-label="Send message"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-600 text-white transition hover:bg-sky-500 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
            >
              {pending ? (
                <LoaderCircle className="h-4 w-4 animate-spin" />
              ) : (
                <Send className="h-4 w-4" />
              )}
            </button>
          </form>
        </div>
      )}
    </>
  );
}
