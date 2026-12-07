import { useEffect, useRef, useState } from 'react';

type Msg = { role: 'user' | 'assistant'; content: string };
type State = 'idle' | 'listening' | 'thinking' | 'speaking';

const GREETING = "Hello, thank you for opening and reviewing my portfolio. This is Jiya's portfolio. If you want, I can guide you through it — my projects, my work as an AI Engineer, my skills, anything. Just tap me and ask.";

// Spoken text: say the name right ("JEE-ya") and strip any stray markdown.
const forSpeech = (t: string) => t.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/[*_#`>]/g, '').replace(/\bJiya('s)?\b/g, 'Jeeya$1');

const sections: [RegExp, string][] = [
  [/project|cropwise|copilot|sentinel|rag|demo/i, '#projects'],
  [/experience|magppie|autodialer|erp|10x|work(ed|s)? (at|as)/i, '#experience'],
  [/skill|stack|python|react|tech/i, '#skills'],
  [/contact|email|hire|reach|notice|available|linkedin/i, '#contact'],
  [/about|who is|introduc|education|degree/i, '#about'],
];

function pickVoice() {
  const vs = speechSynthesis.getVoices();
  return vs.find((v) => /en-IN/i.test(v.lang) && /female|veena|isha|heera/i.test(v.name))
    || vs.find((v) => /Samantha|Google UK English Female|Google US English|Microsoft (Aria|Jenny|Zira)/i.test(v.name))
    || vs.find((v) => /^en/i.test(v.lang));
}

export default function VoiceGuide() {
  const [state, setState] = useState<State>('idle');
  const [bubble, setBubble] = useState(GREETING);
  const [showBubble, setShowBubble] = useState(true);
  const [typed, setTyped] = useState('');
  const history = useRef<Msg[]>([]);
  const greeted = useRef(false);
  const rec = useRef<any>(null);
  const canSpeak = typeof window !== 'undefined' && 'speechSynthesis' in window;
  const SR = typeof window !== 'undefined' ? ((window as any).SpeechRecognition || (window as any).webkitSpeechRecognition) : null;

  function speak(text: string, onEnd?: () => void) {
    if (!canSpeak) { onEnd?.(); return; }
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(forSpeech(text));
    const v = pickVoice(); if (v) u.voice = v;
    u.rate = 1.02; u.pitch = 1.05;
    u.onstart = () => setState('speaking');
    u.onend = u.onerror = () => { setState('idle'); onEnd?.(); };
    speechSynthesis.speak(u);
  }

  function greet() {
    if (greeted.current) return;
    greeted.current = true;
    sessionStorage.setItem('jiya-greeted', '1');
    setBubble(GREETING); setShowBubble(true);
    speak(GREETING);
  }

  // Browsers block audio until the visitor interacts, so greet on the first click / tap / key press.
  useEffect(() => {
    if (sessionStorage.getItem('jiya-greeted')) { greeted.current = true; setShowBubble(false); return; }
    const first = (e: Event) => {
      if ((e.target as HTMLElement)?.closest?.('[data-voice-guide]')) return; // the orb handles its own tap
      greet();
    };
    window.addEventListener('pointerdown', first, { once: true });
    window.addEventListener('keydown', first, { once: true });
    if (canSpeak) speechSynthesis.getVoices();
    return () => { window.removeEventListener('pointerdown', first); window.removeEventListener('keydown', first); };
  }, []);

  async function ask(q: string) {
    const question = q.trim();
    if (!question) return;
    setState('thinking'); setShowBubble(true); setBubble(`“${question}”`);
    history.current = [...history.current, { role: 'user' as const, content: question }].slice(-8);
    let answer = '';
    try {
      const r = await fetch('/api/chat', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ mode: 'voice', messages: history.current }) });
      answer = await r.text();
    } catch { answer = 'Sorry, I could not reach my brain just now. You can email Jiya directly from the Contact section.'; }
    history.current.push({ role: 'assistant', content: answer });
    setBubble(answer);
    const target = sections.find(([re]) => re.test(question) || re.test(answer))?.[1];
    if (target) document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' });
    speak(answer);
  }

  function listen() {
    if (!SR) { setShowBubble(true); return; }
    const r = new SR();
    r.lang = 'en-IN'; r.interimResults = true; r.maxAlternatives = 1;
    let final = '';
    r.onresult = (e: any) => {
      const t = Array.from(e.results).map((x: any) => x[0].transcript).join('');
      setBubble(`“${t}”`);
      if (e.results[e.results.length - 1].isFinal) final = t;
    };
    r.onerror = () => setState('idle');
    r.onend = () => { rec.current = null; if (final) ask(final); else setState('idle'); };
    rec.current = r;
    setState('listening'); setShowBubble(true); setBubble('Listening…');
    r.start();
  }

  function onOrb() {
    if (!greeted.current) { greet(); return; }
    if (state === 'speaking') { speechSynthesis.cancel(); setState('idle'); return; }
    if (state === 'listening') { rec.current?.stop(); return; }
    if (state === 'idle') listen();
  }

  const label = { idle: SR ? 'Tap to talk' : 'Type a question', listening: 'Listening… tap to stop', thinking: 'Thinking…', speaking: 'Speaking… tap to stop' }[state];

  return (
    <div data-voice-guide className="fixed bottom-5 left-5 z-50 flex max-w-[min(340px,calc(100vw-2.5rem))] flex-col items-start gap-3">
      {showBubble && (
        <div className="glass relative rounded-2xl rounded-bl-sm p-4 text-sm leading-relaxed text-text/90 shadow-2xl">
          <button onClick={() => setShowBubble(false)} aria-label="Hide" className="absolute right-2 top-1 text-muted hover:text-white">×</button>
          <div className="pr-4">{bubble}</div>
          {!greeted.current && <button onClick={greet} className="mt-3 rounded-full bg-gold px-3 py-1 text-xs font-semibold text-bg">🔊 Tap to hear me</button>}
          {greeted.current && !SR && state === 'idle' && (
            <form onSubmit={(e) => { e.preventDefault(); ask(typed); setTyped(''); }} className="mt-3 flex gap-2">
              <input value={typed} onChange={(e) => setTyped(e.target.value)} placeholder="Ask me anything…" className="min-w-0 flex-1 rounded-md border border-line bg-bg/70 px-2 py-1 text-xs outline-none" />
              <button className="rounded-md bg-gold px-2 py-1 text-xs font-semibold text-bg">Ask</button>
            </form>
          )}
        </div>
      )}
      <div className="flex items-center gap-3">
        <button onClick={onOrb} aria-label={`Voice guide: ${label}`} className={`orb orb-${state}`}><span className="orb-core" /></button>
        <span className="glass rounded-full px-3 py-1 font-mono text-[11px] text-muted">{label}</span>
      </div>
    </div>
  );
}
