import { useCallback, useEffect, useRef, useState } from 'react';
import { SITE, whatsappLink } from '../config/site';
import Turnstile from './Turnstile';

interface Props {
  turnstileSiteKey: string;
}

interface ChatMsg {
  role: 'user' | 'assistant';
  content: string;
}

const INITIAL_MSG: ChatMsg = {
  role: 'assistant',
  content: 'Olá! Posso ajudar com informações sobre nossos serviços de engenharia. Como posso ajudar?',
};

const QUICK_CHIPS = [
  'Adequação NR-12',
  'Projeto mecânico',
  'Desenho técnico',
  'Solicitar orçamento',
];

export default function ChatWidget({ turnstileSiteKey }: Props) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMsg[]>([INITIAL_MSG]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState('');
  const [hasSession, setHasSession] = useState(false);

  const panelRef = useRef<HTMLDivElement | null>(null);
  const toggleRef = useRef<HTMLButtonElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const handleToken = useCallback((token: string) => {
    setTurnstileToken(token);
  }, []);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const openWidget = () => {
    setOpen(true);
    const w = window as unknown as { trackEvent?: (name: string) => void };
    w.trackEvent?.('chat_open');
  };

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    if (!hasSession && turnstileSiteKey && !turnstileToken) {
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: 'Conclua a verificação anti-spam abaixo para iniciar.' },
      ]);
      return;
    }

    const nextHistory: ChatMsg[] = [...messages, { role: 'user' as const, content: trimmed }].slice(-10);
    setMessages(nextHistory);
    setInput('');
    setLoading(true);

    try {
      const apiMessages = nextHistory.filter((m, idx) => !(idx === 0 && m === INITIAL_MSG));
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: apiMessages,
          turnstileToken: hasSession ? '' : turnstileToken,
        }),
      });

      const data = (await res.json().catch(() => ({}))) as { reply?: string; error?: string };
      if (res.ok && data.reply) {
        setHasSession(true);
        setMessages((prev) => [...prev, { role: 'assistant', content: data.reply as string }]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            role: 'assistant',
            content:
              data.error ||
              `No momento não foi possível responder por aqui. Fale conosco pelo WhatsApp ${SITE.whatsapp.display} ou em /contato/.`,
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: `Sem conexão com o assistente. Você pode falar diretamente pelo WhatsApp ${SITE.whatsapp.display}.`,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {!open && (
        <button
          ref={toggleRef}
          type="button"
          className="chat-fab"
          onClick={openWidget}
          aria-label="Fale com nosso assistente"
        >
          <span className="chat-fab__dot" aria-hidden="true" />
          <span>Fale com nosso assistente</span>
        </button>
      )}

      {open && (
        <div
          ref={panelRef}
          className="chat-panel"
          role="dialog"
          aria-modal="false"
          aria-label="Assistente ADETAILS"
        >
          <div className="chat-panel__head">
            <div>
              <strong>Assistente ADETAILS</strong>
              <span>Atendimento inicial</span>
            </div>
            <button
              type="button"
              className="chat-panel__close"
              onClick={() => {
                setOpen(false);
                toggleRef.current?.focus();
              }}
              aria-label="Fechar assistente"
            >
              ×
            </button>
          </div>

          <div className="chat-panel__messages" aria-live="polite">
            {messages.map((m, idx) => (
              <div key={idx} className={`chat-bubble chat-bubble--${m.role}`}>
                {m.content}
              </div>
            ))}
            {loading && <div className="chat-bubble chat-bubble--assistant">Digitando...</div>}
          </div>

          <div className="chat-panel__chips" role="group" aria-label="Sugestões rápidas">
            {QUICK_CHIPS.map((chip) => (
              <button
                key={chip}
                type="button"
                className="chat-chip"
                onClick={() => sendMessage(chip)}
                disabled={loading}
              >
                {chip}
              </button>
            ))}
          </div>

          {!hasSession && turnstileSiteKey && (
            <div className="chat-panel__turnstile">
              <Turnstile siteKey={turnstileSiteKey} onToken={handleToken} />
            </div>
          )}

          <p className="chat-panel__notice">Não envie dados sensíveis.</p>

          <form
            className="chat-panel__form"
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
          >
            <input
              ref={inputRef}
              type="text"
              maxLength={1000}
              placeholder="Digite sua dúvida..."
              aria-label="Mensagem para o assistente"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button type="submit" disabled={loading || !input.trim()}>
              Enviar
            </button>
          </form>

          <div className="chat-panel__links">
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
              Prefere falar com uma pessoa? WhatsApp
            </a>
            <a href="/contato/">Ir para Orçamento</a>
          </div>
        </div>
      )}
    </>
  );
}
