import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check, X } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription, DialogClose } from "@/components/ui/dialog";

const base = import.meta.env.BASE_URL;
const scopes = ["Agentic workflow", "Production LLM system", "Evaluation & reliability", "Not sure yet"];

function Inquiry({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [scope, setScope] = useState(scopes[0]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [brief, setBrief] = useState("");
  const [err, setErr] = useState("");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !/^\S+@\S+\.\S+$/.test(email) || brief.trim().length < 12) {
      setErr("A name, a working email, and a sentence or two about the problem.");
      return;
    }
    setErr("");
    setBusy(true);
    setTimeout(() => { setBusy(false); setSent(true); }, 900);
  };

  const change = (o: boolean) => {
    onOpenChange(o);
    if (!o) setTimeout(() => { setSent(false); setName(""); setEmail(""); setBrief(""); setErr(""); }, 300);
  };

  const field = "w-full bg-transparent border-0 border-b border-foreground/20 px-0 py-2.5 text-[15px] outline-none focus:border-primary transition-colors placeholder:text-foreground/30";
  const label = "font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground";

  return (
    <Dialog open={open} onOpenChange={change}>
      <DialogContent className="max-w-[560px] rounded-none border-foreground/15 bg-card p-0 gap-0 [&>button]:hidden">
        <div className="flex items-center justify-between border-b border-foreground/10 px-7 py-4">
          <span className={label}>Inquiry / KS-{sent ? "0417" : "----"}</span>
          <DialogClose data-testid="button-close-dialog" className="text-foreground/50 hover:text-primary transition-colors"><X className="h-4 w-4" /></DialogClose>
        </div>
        {sent ? (
          <div className="px-7 py-12 rise" data-testid="status-inquiry-sent">
            <div className="mb-8 flex h-12 w-12 items-center justify-center bg-primary text-primary-foreground"><Check className="h-5 w-5" /></div>
            <DialogTitle className="font-serif text-4xl font-normal leading-tight">Received, {name.split(" ")[0]}.</DialogTitle>
            <DialogDescription className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
              A partner — not a salesperson — will read this and reply to <span className="text-foreground">{email}</span> within two working days, usually with questions rather than a deck.
            </DialogDescription>
            <button onClick={() => change(false)} data-testid="button-done" className="mt-10 font-mono text-xs uppercase tracking-[0.18em] text-primary hover:underline underline-offset-4">Close</button>
          </div>
        ) : (
          <form onSubmit={submit} className="px-7 pb-7 pt-8">
            <DialogTitle className="font-serif text-4xl font-normal leading-tight">Tell us what should <em className="text-primary">exist.</em></DialogTitle>
            <DialogDescription className="mt-2 text-sm text-muted-foreground">We take on four engagements a quarter. Be specific.</DialogDescription>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <label className="block"><span className={label}>Name</span><input data-testid="input-name" className={field} value={name} onChange={(e) => setName(e.target.value)} placeholder="Mara Okonkwo" /></label>
              <label className="block"><span className={label}>Work email</span><input data-testid="input-email" className={field} value={email} onChange={(e) => setEmail(e.target.value)} placeholder="mara@company.com" /></label>
            </div>
            <div className="mt-7"><span className={label}>Scope</span>
              <div className="mt-3 flex flex-wrap gap-2">
                {scopes.map((s, i) => (
                  <button type="button" key={s} data-testid={`button-scope-${i}`} onClick={() => setScope(s)}
                    className={`border px-3 py-1.5 text-[13px] transition-all ${scope === s ? "border-primary bg-primary text-primary-foreground" : "border-foreground/20 hover:border-foreground/60"}`}>{s}</button>
                ))}
              </div>
            </div>
            <label className="mt-7 block"><span className={label}>The problem</span>
              <textarea data-testid="input-brief" rows={3} className={`${field} resize-none`} value={brief} onChange={(e) => setBrief(e.target.value)} placeholder="Our claims team triages 3,400 documents a week by hand..." /></label>
            {err && <p data-testid="text-error" className="mt-4 text-[13px] text-primary">{err}</p>}
            <button type="submit" disabled={busy} data-testid="button-submit-inquiry"
              className="group mt-8 flex w-full items-center justify-between bg-foreground px-5 py-4 text-background transition-colors hover:bg-primary disabled:opacity-70">
              <span className="text-[15px]">{busy ? "Sending..." : "Send inquiry"}</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}

export default function Home() {
  const [open, setOpen] = useState(false);
  const d = (ms: number) => ({ animationDelay: `${ms}ms` });

  return (
    <div className="relative min-h-[100dvh] overflow-hidden bg-background text-foreground">
      {/* architectural grid */}
      <div className="pointer-events-none absolute inset-0 hidden md:block">
        {[25, 50, 75].map((x) => <div key={x} className="absolute top-0 bottom-0 w-px bg-foreground/[0.06]" style={{ left: `${x}%` }} />)}
      </div>

      <header className="relative z-10 mx-auto flex max-w-[1440px] items-center justify-between px-6 py-6 md:px-10 rise" style={d(0)}>
        <a href={base} data-testid="link-home" className="flex items-center gap-3">
          <svg viewBox="0 0 24 24" className="h-5 w-5 text-primary" fill="currentColor"><path d="M12 3 22 12 12 9 2 12Z" /><path d="M12 11l2 10h-4Z" /></svg>
          <span className="text-[15px] font-medium tracking-tight">Kestrel<span className="text-muted-foreground"> AI</span></span>
        </a>
        <nav className="hidden items-center gap-9 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground md:flex">
          <span>Systems</span><span>Agents</span><span>Method</span>
        </nav>
        <button onClick={() => setOpen(true)} data-testid="button-nav-contact" className="font-mono text-[11px] uppercase tracking-[0.18em] border-b border-foreground pb-0.5 hover:text-primary hover:border-primary transition-colors">Start a project</button>
      </header>

      <main className="relative z-10 mx-auto grid max-w-[1440px] gap-10 px-6 pb-10 pt-10 md:grid-cols-12 md:px-10 md:pt-16">
        <div className="md:col-span-7 flex flex-col">
          <p className="rise font-mono text-[11px] uppercase tracking-[0.2em] text-primary" style={d(150)}>Applied AI studio — est. 2021</p>
          <h1 className="mt-8 font-serif text-[clamp(3.25rem,8.2vw,8.5rem)] leading-[0.92] tracking-[-0.02em]">
            <span className="rise block" style={d(250)}>AI that holds</span>
            <span className="rise block" style={d(380)}>its line in</span>
            <span className="rise block italic text-primary" style={d(510)}>production.</span>
          </h1>
          <p className="rise mt-10 max-w-[440px] text-[17px] leading-relaxed text-muted-foreground" style={d(700)}>
            We design, engineer and ship autonomous systems for companies that would rather have one working agent than ten demos. Small senior team. Measured outcomes. No theatre.
          </p>
          <div className="rise mt-10 flex flex-wrap items-center gap-6" style={d(850)}>
            <button onClick={() => setOpen(true)} data-testid="button-hero-cta"
              className="group flex items-center gap-4 bg-primary px-7 py-4 text-primary-foreground transition-all hover:bg-foreground active:scale-[0.98]">
              <span className="text-[15px]">Brief us on a problem</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </button>
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">2 slots open — Q3</span>
          </div>
        </div>

        <div className="md:col-span-5 rise" style={d(450)}>
          <figure className="relative">
            <div className="overflow-hidden">
              <img src={`${base}hero.jpg`} alt="Light cutting across a concrete monolith" data-testid="img-hero"
                className="aspect-[4/5] w-full object-cover transition-transform duration-[2000ms] hover:scale-[1.03]" />
            </div>
            <div className="absolute -left-3 top-6 h-16 w-[3px] bg-primary" />
            <figcaption className="mt-3 flex justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              <span>Fig. 01 — Hover, then strike</span><span>51.5072° N</span>
            </figcaption>
          </figure>
        </div>
      </main>

      <footer className="relative z-10 mx-auto max-w-[1440px] px-6 pb-8 md:px-10 rise" style={d(1050)}>
        <div className="grid grid-cols-2 gap-6 border-t border-foreground/15 pt-6 md:grid-cols-4">
          {[["38", "systems in production"], ["11.4M", "agent runs / month"], ["97.3%", "eval pass rate at handoff"], ["6 wks", "median to first deploy"]].map(([n, l]) => (
            <div key={l} data-testid={`stat-${l.split(" ")[0]}`}>
              <div className="font-serif text-3xl">{n}</div>
              <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">{l}</div>
            </div>
          ))}
        </div>
        <div className="mt-8 flex justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
          <span>Kestrel AI, London & Lisbon</span><span>studio@kestrel.ai</span>
        </div>
      </footer>

      <Inquiry open={open} onOpenChange={setOpen} />
    </div>
  );
}
