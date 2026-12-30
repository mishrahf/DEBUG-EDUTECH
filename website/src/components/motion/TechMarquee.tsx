const KEYWORDS = [
  "AI AGENTS",
  "LLM INTEGRATION",
  "REAL-TIME SYSTEMS",
  "AUTOMATION",
  "DISTRIBUTED COMPUTE",
  "RAPID DEBUGGING",
  "CLIENT DEPLOYMENTS",
  "FORWARD DEPLOYED ENGINEERING",
];

export default function TechMarquee() {
  const items = [...KEYWORDS, ...KEYWORDS];

  return (
    <div className="overflow-hidden border-y border-border bg-surface/60 py-3">
      <div className="marquee-track">
        {items.map((word, i) => (
          <span
            key={`${word}-${i}`}
            className="terminal-chip mx-6 flex items-center gap-2 whitespace-nowrap text-xs text-foreground/50"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-brand" />
            {word}
          </span>
        ))}
      </div>
    </div>
  );
}
