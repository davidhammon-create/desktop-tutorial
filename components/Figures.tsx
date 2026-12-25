const FIGURES = [
  "brain-model",
  "prompt-loop",
  "github-flow",
  "api-keys",
  "computer-use",
  "local-ai",
  "media-studio",
  "apple-layout",
  "agent-graph",
  "safety",
] as const;

export type FigureName = (typeof FIGURES)[number];

type FigureProps = { name: string };

function isFigureName(name: string): name is FigureName {
  return (FIGURES as readonly string[]).includes(name);
}

function svgProps() {
  return {
    viewBox: "0 0 720 280",
    role: "img" as const,
    "aria-hidden": true,
  };
}

function BrainModel() {
  return (
    <svg {...svgProps()}>
      <rect width="720" height="280" rx="24" fill="var(--fill)" />
      <circle cx="160" cy="140" r="78" fill="none" stroke="var(--blue)" strokeWidth="8" />
      <path d="M110 140c10-40 40-62 70-62s52 18 70 52" fill="none" stroke="var(--purple)" strokeWidth="6" />
      <text x="270" y="92" fill="var(--label)" fontSize="22" fontWeight="700">Modell</text>
      <text x="270" y="124" fill="var(--secondary)" fontSize="16">Gewichte, Token, Kontext</text>
      <rect x="430" y="70" width="230" height="140" rx="22" fill="var(--bg-elevated)" stroke="var(--separator)" />
      <text x="454" y="118" fill="var(--label)" fontSize="22" fontWeight="700">Produkt</text>
      <text x="454" y="150" fill="var(--secondary)" fontSize="16">Chat, App, Regeln, Speicher</text>
    </svg>
  );
}

function PromptLoop() {
  return (
    <svg {...svgProps()}>
      <rect width="720" height="280" rx="24" fill="var(--fill)" />
      {["Ziel", "Rolle", "Beispiel", "Prüfung"].map((label, i) => (
        <g key={label} transform={`translate(${40 + i * 170} 78)`}>
          <rect width="150" height="124" rx="20" fill="var(--bg-elevated)" stroke="var(--separator)" />
          <circle cx="28" cy="32" r="14" fill="var(--blue)" />
          <text x="24" y="37" fill="#fff" fontSize="14" fontWeight="700">{i + 1}</text>
          <text x="20" y="78" fill="var(--label)" fontSize="18" fontWeight="650">{label}</text>
        </g>
      ))}
    </svg>
  );
}

function GithubFlow() {
  return (
    <svg {...svgProps()}>
      <rect width="720" height="280" rx="24" fill="var(--fill)" />
      {["Repo", "Branch", "Commit", "PR", "Merge"].map((label, i) => (
        <g key={label}>
          <circle cx={80 + i * 140} cy="132" r="34" fill="var(--bg-elevated)" stroke="var(--blue)" strokeWidth="4" />
          <text x={80 + i * 140} y="138" textAnchor="middle" fill="var(--label)" fontSize="13" fontWeight="700">{label}</text>
          {i < 4 ? <path d={`M${114 + i * 140} 132 H${186 + i * 140}`} stroke="var(--tertiary)" strokeWidth="3" /> : null}
        </g>
      ))}
    </svg>
  );
}

function ApiKeys() {
  return (
    <svg {...svgProps()}>
      <rect width="720" height="280" rx="24" fill="var(--fill)" />
      <rect x="48" y="70" width="190" height="140" rx="20" fill="var(--bg-elevated)" stroke="var(--separator)" />
      <text x="70" y="130" fill="var(--label)" fontSize="18" fontWeight="700">Deine App</text>
      <text x="70" y="156" fill="var(--secondary)" fontSize="14">fragt an</text>
      <path d="M250 140 H330" stroke="var(--blue)" strokeWidth="4" />
      <rect x="330" y="70" width="150" height="140" rx="20" fill="var(--blue)" />
      <text x="352" y="140" fill="#fff" fontSize="16" fontWeight="700">API-Key</text>
      <path d="M490 140 H560" stroke="var(--blue)" strokeWidth="4" />
      <rect x="560" y="70" width="120" height="140" rx="20" fill="var(--bg-elevated)" stroke="var(--separator)" />
      <text x="578" y="140" fill="var(--label)" fontSize="16" fontWeight="700">Modell</text>
    </svg>
  );
}

function ComputerUse() {
  return (
    <svg {...svgProps()}>
      <rect width="720" height="280" rx="24" fill="var(--fill)" />
      <rect x="70" y="48" width="280" height="184" rx="16" fill="var(--bg-elevated)" stroke="var(--separator)" />
      <rect x="86" y="64" width="248" height="28" rx="8" fill="var(--fill)" />
      <rect x="86" y="106" width="160" height="90" rx="10" fill="rgba(10,132,255,.18)" />
      <rect x="258" y="106" width="76" height="90" rx="10" fill="var(--fill)" />
      <circle cx="520" cy="140" r="70" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="6" />
      <text x="520" y="136" textAnchor="middle" fill="var(--label)" fontSize="18" fontWeight="700">KI</text>
      <text x="520" y="160" textAnchor="middle" fill="var(--secondary)" fontSize="13">klickt, tippt, liest</text>
    </svg>
  );
}

function LocalAi() {
  return (
    <svg {...svgProps()}>
      <rect width="720" height="280" rx="24" fill="var(--fill)" />
      <rect x="80" y="60" width="230" height="160" rx="22" fill="var(--bg-elevated)" stroke="var(--separator)" />
      <text x="108" y="130" fill="var(--label)" fontSize="22" fontWeight="700">Dein Rechner</text>
      <text x="108" y="160" fill="var(--secondary)" fontSize="15">Ollama + Modelldatei</text>
      <rect x="400" y="60" width="240" height="160" rx="22" fill="var(--bg-elevated)" stroke="var(--separator)" />
      <text x="428" y="130" fill="var(--label)" fontSize="22" fontWeight="700">Cloud</text>
      <text x="428" y="160" fill="var(--secondary)" fontSize="15">Daten verlassen dich</text>
    </svg>
  );
}

function MediaStudio() {
  return (
    <svg {...svgProps()}>
      <rect width="720" height="280" rx="24" fill="var(--fill)" />
      {["Bild", "Video", "Stimme"].map((label, i) => (
        <g key={label} transform={`translate(${70 + i * 210} 62)`}>
          <rect width="180" height="156" rx="24" fill="var(--bg-elevated)" stroke="var(--separator)" />
          <rect x="22" y="24" width="136" height="72" rx="14" fill={i === 0 ? "rgba(10,132,255,.2)" : i === 1 ? "rgba(175,82,222,.2)" : "rgba(52,199,89,.2)"} />
          <text x="90" y="132" textAnchor="middle" fill="var(--label)" fontSize="18" fontWeight="700">{label}</text>
        </g>
      ))}
    </svg>
  );
}

function AppleLayout() {
  return (
    <svg {...svgProps()}>
      <rect width="720" height="280" rx="24" fill="var(--fill)" />
      <rect x="40" y="36" width="200" height="208" rx="28" fill="var(--bg-elevated)" stroke="var(--separator)" />
      <rect x="58" y="56" width="164" height="28" rx="10" fill="var(--fill)" />
      <rect x="58" y="96" width="164" height="52" rx="16" fill="rgba(10,132,255,.16)" />
      <rect x="58" y="158" width="78" height="62" rx="16" fill="var(--fill)" />
      <rect x="144" y="158" width="78" height="62" rx="16" fill="var(--fill)" />
      <rect x="268" y="36" width="412" height="208" rx="20" fill="var(--bg-elevated)" stroke="var(--separator)" />
      <text x="292" y="86" fill="var(--label)" fontSize="28" fontWeight="700">Large Title</text>
      <text x="292" y="122" fill="var(--secondary)" fontSize="16">Grouped List · Widgets · SF-Typo</text>
      <rect x="292" y="148" width="348" height="18" rx="6" fill="var(--fill)" />
      <rect x="292" y="178" width="260" height="18" rx="6" fill="var(--fill)" />
    </svg>
  );
}

function AgentGraph() {
  return (
    <svg {...svgProps()}>
      <rect width="720" height="280" rx="24" fill="var(--fill)" />
      <circle cx="140" cy="140" r="42" fill="var(--blue)" />
      <text x="140" y="146" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="700">Ziel</text>
      <circle cx="360" cy="80" r="36" fill="var(--bg-elevated)" stroke="var(--separator)" strokeWidth="3" />
      <text x="360" y="86" textAnchor="middle" fill="var(--label)" fontSize="12">Plan</text>
      <circle cx="360" cy="200" r="36" fill="var(--bg-elevated)" stroke="var(--separator)" strokeWidth="3" />
      <text x="360" y="206" textAnchor="middle" fill="var(--label)" fontSize="12">Tool</text>
      <circle cx="560" cy="140" r="42" fill="var(--green)" />
      <text x="560" y="146" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="700">Check</text>
      <path d="M182 140 H318 M396 80 H520 M396 200 H520" stroke="var(--tertiary)" strokeWidth="3" fill="none" />
    </svg>
  );
}

function Safety() {
  return (
    <svg {...svgProps()}>
      <rect width="720" height="280" rx="24" fill="var(--fill)" />
      <path d="M360 46l120 42v70c0 62-48 104-120 126-72-22-120-64-120-126V88z" fill="var(--bg-elevated)" stroke="var(--green)" strokeWidth="6" />
      <text x="360" y="150" textAnchor="middle" fill="var(--label)" fontSize="18" fontWeight="700">Nicht alles teilen</text>
      <text x="360" y="176" textAnchor="middle" fill="var(--secondary)" fontSize="14">Passwörter, Krankenakten, Geheimnisse</text>
    </svg>
  );
}

export function Figure({ name }: FigureProps) {
  const resolved: FigureName = isFigureName(name) ? name : "prompt-loop";
  switch (resolved) {
    case "brain-model":
      return <BrainModel />;
    case "prompt-loop":
      return <PromptLoop />;
    case "github-flow":
      return <GithubFlow />;
    case "api-keys":
      return <ApiKeys />;
    case "computer-use":
      return <ComputerUse />;
    case "local-ai":
      return <LocalAi />;
    case "media-studio":
      return <MediaStudio />;
    case "apple-layout":
      return <AppleLayout />;
    case "agent-graph":
      return <AgentGraph />;
    case "safety":
      return <Safety />;
    default: {
      const _never: never = resolved;
      return _never;
    }
  }
}
