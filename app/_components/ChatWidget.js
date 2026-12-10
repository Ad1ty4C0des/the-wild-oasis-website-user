"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";

function formatMessageContent(content) {
  // Regex to turn cabin paths like /cabins/12 into clickable links
  const pathRegex = /(\/cabins\/\d+)/g;
  const parts = content.split(pathRegex);

  return parts.map((part, index) => {
    if (pathRegex.test(part)) {
      return (
        <Link
          key={index}
          href={part}
          className="link"
        >
          {part}
        </Link>
      );
    }
    return part;
  });
}

function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Welcome to The Wild Oasis. I am your personal AI concierge. Ask me about cabin availability, quiet seasons, or find the ideal cabin for your getaway.",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  async function handleSend(textToSend) {
    const query = (textToSend || input).trim();
    if (!query || isLoading) return;

    const userMessage = { role: "user", content: query };
    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setInput("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: updatedMessages }),
      });

      const data = await res.json();

      if (data.error) {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content:
              data.error ||
              "I apologize, I could not complete your request. Please try again.",
          },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          { role: "assistant", content: data.message },
        ]);
      }
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Connection interrupted. Please verify your internet and try again.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <>
      {/* Toggle */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="stock fixed bottom-lg right-lg z-toast h-12 px-md !rounded-control flex items-center gap-xs text-sm text-ink hover:text-accent transition-colors duration-short ease-out"
        aria-label={isOpen ? "Close AI Concierge" : "Open AI Concierge"}
        aria-expanded={isOpen}
      >
        {isOpen ? (
          <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
          </svg>
        )}
        <span className="hidden sm:inline">{isOpen ? "Close" : "Concierge"}</span>
      </button>

      {/* Chat window */}
      {isOpen && (
        <div
          role="dialog"
          aria-label="Wild Oasis Concierge"
          className="stock pop-in fixed bottom-[88px] right-md sm:right-lg z-toast w-[calc(100%-2rem)] sm:w-[400px] max-h-[580px] flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="px-lg py-md border-b border-card-edge flex items-center justify-between">
            <div>
              <h3 className="pressed">Wild Oasis Concierge</h3>
              <p className="text-xs text-muted">AI concierge</p>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="h-10 w-10 grid place-items-center rounded-control text-ink-2 hover:text-ink hover:bg-paper-2 transition-colors duration-short"
              aria-label="Close"
            >
              <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Messages */}
          <div
            className="flex-1 overflow-y-auto px-lg py-md space-y-sm min-h-[300px] max-h-[380px] chat-scrollbar"
            aria-live="polite"
          >
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] px-md py-sm text-sm leading-relaxed whitespace-pre-wrap rounded-bubble ${
                    msg.role === "user"
                      ? "bg-ink text-paper"
                      : "bg-paper border border-card-edge text-ink-2"
                  }`}
                >
                  {formatMessageContent(msg.content)}
                </div>
              </div>
            ))}

            {isLoading && (
              <p className="text-sm text-muted" role="status">
                Writing a reply…
              </p>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick questions */}
          {messages.length <= 2 && (
            <div className="px-lg pb-sm flex flex-wrap gap-xs">
              {[
                "Which cabin fits 4 guests?",
                "What is the cheapest cabin?",
                "Tell me about breakfast & policies",
              ].map((query) => (
                <button
                  type="button"
                  key={query}
                  onClick={() => handleSend(query)}
                  className="text-xs px-sm min-h-[32px] rounded-control border border-card-edge text-ink-2 hover:text-ink hover:border-ink transition-colors duration-short ease-out"
                >
                  {query}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="px-lg py-md border-t border-card-edge"
          >
            <div className="flex items-end gap-sm">
              <label htmlFor="concierge-input" className="visually-hidden">
                Message the concierge
              </label>
              <input
                id="concierge-input"
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about dates, prices, cabins"
                className="field flex-1 text-sm"
                disabled={isLoading}
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                className="btn btn-small"
                aria-label="Send message"
              >
                Send
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}

export default ChatWidget;
