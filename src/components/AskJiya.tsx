import { useEffect, useRef, useState, type ReactNode } from 'react';

type Msg = { role: 'user' | 'assistant'; content: string };

const starters = [
  "What does Jiya do at Magppie?",
  'Walk me through CropWise',
  'How does she evaluate her RAG systems?',
  "What's her notice period and location?",
];

const greeting: Msg = { role: 'assistant', content: "Hi! I'm Jiya's portfolio guide. Ask me about her work as an AI Engineer at Magppie, her projects, skills or availability — or pick a question below." };

/** Renders [text](url) links and **bold**; everything else stays plain text. */
function render(s: string): ReactNode[] {
  return s.split(/(\[[^\]]+\]\([^)\s]+\)|\*\*[^*]+\*\*)/g).map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
    if (link) {
      const href = link[2];
      const safe = href.startsWith('/') || href.startsWith('https://') || href.startsWith('mailto:');
      if (!safe) return link[1];
      const internal = href.startsWith('/');
      return <a key={i} href={href} target={internal ? undefined : '_blank'} rel="noreferrer" className="text-gold underline underline-offset-2">{link[1]}</a>;
    }
    const bold = part.match(/^\*\*([^*]+)\*\*$/);
    if (bold) return <strong key={i} className="text-white">{render(bold[1])}</strong>;
    return part;
  });
}

export default function AskJiya() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([greeting]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const scroller = useRef<HTMLDivElement>(null);

  useEffect(() => { scroller.current?.scrollTo({ top: scroller.current.scrollHeight }); }, [msgs, open]);

  async function send(q: string) {
    const question = q.trim();
    if (!question || busy) return;
    const history = [...msgs.filter((m) => m !== greeting), { role: 'user' as const, content: question }];
    setMsgs([...msgs, { role: 'user', content: question }, { role: 'assistant', content: '' }]);
    setInput('');
    setBusy(true);
    const append = (t: string) => setMsgs((m) => { const c = m.slice(); c[c.length - 1] = { role: 'assistant', content: c[c.length - 1].content + t }; return c; });
    try {
      const r = await fetch('/api/chat', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ messages: history }) });
      if (!r.body) throw new Error();
      const reader = r.body.getReader();
      const dec = new TextDecoder();
      for (;;) { const { done, value } = await reader.read(); if (done) break; append(dec.decode(value, { stream: true })); }
    } catch {
      append('Sorry, something went wrong. You can email Jiya at jiyaswiach1234@gmail.com.');
    } finally { setBusy(false); }
  }

  return (
    <>
      {!open && (
        <button onClick={() => setOpen(true)} aria-label="Ask about Jiya" className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-gold px-4 py-3 font-semibold text-bg shadow-[0_8px_30px_#f5c45040] hover:bg-yellow-300">
          <span className="h-2 w-2 animate-pulse rounded-full bg-bg" />Ask about Jiya
        </button>
      )}
      {open && (
        <div role="dialog" aria-label="Ask about Jiya" className="glass fixed bottom-4 right-4 z-50 flex h-[min(560px,calc(100vh-2rem))] w-[min(380px,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl shadow-2xl">
          <div className="flex items-center justify-between border-b border-line px-4 py-3">
            <div><div className="font-semibold text-white">Ask about Jiya</div><div className="font-mono text-[11px] text-muted">AI guide · answers from her résumé & portfolio</div></div>
            <button onClick={() => setOpen(false)} aria-label="Close chat" className="rounded px-2 text-xl text-muted hover:text-white">×</button>
          </div>
          <div ref={scroller} className="flex-1 space-y-3 overflow-y-auto px-4 py-3 text-sm leading-relaxed">
            {msgs.map((m, i) => (
              <div key={i} className={m.role === 'user' ? 'ml-8 rounded-xl rounded-br-sm bg-gold/15 px-3 py-2 text-text' : 'mr-4 whitespace-pre-wrap text-text/90'}>
                {m.content ? render(m.content) : <span className="caret text-muted">thinking</span>}
              </div>
            ))}
            {msgs.length === 1 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {starters.map((s) => <button key={s} onClick={() => send(s)} className="rounded-full border border-gold-dim px-3 py-1 text-xs text-gold hover:bg-gold/10">{s}</button>)}
              </div>
            )}
          </div>
          <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="flex gap-2 border-t border-line p-3">
            <input value={input} onChange={(e) => setInput(e.target.value)} maxLength={600} placeholder="Ask about her work, skills, availability…" className="min-w-0 flex-1 rounded-md border border-line bg-bg/70 px-3 py-2 text-sm text-text outline-none focus:border-gold-dim" />
            <button disabled={busy || !input.trim()} className="rounded-md bg-gold px-3 py-2 text-sm font-semibold text-bg disabled:opacity-40">Send</button>
          </form>
          <div className="px-4 pb-2 text-center font-mono text-[10px] text-muted/70">AI can be wrong — confirm details on the <a href="/Jiya_Siwach_Resume.pdf" className="underline">résumé</a>.</div>
        </div>
      )}
    </>
  );
}
