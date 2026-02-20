import { useState, useEffect } from "react";
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  PieChart, Pie, Cell, RadarChart, Radar, PolarGrid,
  PolarAngleAxis, XAxis, YAxis, CartesianGrid, Tooltip,
  Legend, ResponsiveContainer
} from "recharts";
import {
  TrendingUp, Users, Globe, Search, BarChart2, Plus, Settings,
  Bell, ChevronRight, Star, MapPin, Target, Zap, Eye, Link,
  ArrowUpRight, ArrowDownRight, Download, Edit3, Trash2,
  CheckCircle, Clock, DollarSign, Activity, Menu, X, Hash,
  FileText, Building, ExternalLink, Cpu, Save, RefreshCw,
  ToggleLeft, ToggleRight, ChevronDown, ChevronUp, Filter,
  Sliders, Monitor, Smartphone, Tablet
} from "lucide-react";

const C = {
  bg: "#050a14", surface: "#0b1220", card: "#0f1a2e", border: "#1a2d4a",
  accent: "#00d4ff", accent2: "#7c3aed", green: "#10d994", orange: "#f59e0b",
  red: "#ef4444", text: "#e2eaf5", muted: "#5a7a99", highlight: "rgba(0,212,255,0.08)",
};
const COLORS = [C.accent, C.accent2, C.green, C.orange, C.red, "#06b6d4", "#f472b6", "#84cc16"];

const ALL_COUNTRIES = [
  { code: "US", name: "United States", flag: "🇺🇸", region: "North America" },
  { code: "GB", name: "United Kingdom", flag: "🇬🇧", region: "Europe" },
  { code: "CA", name: "Canada", flag: "🇨🇦", region: "North America" },
  { code: "AU", name: "Australia", flag: "🇦🇺", region: "Oceania" },
  { code: "DE", name: "Germany", flag: "🇩🇪", region: "Europe" },
  { code: "NL", name: "Netherlands", flag: "🇳🇱", region: "Europe" },
  { code: "FR", name: "France", flag: "🇫🇷", region: "Europe" },
  { code: "IN", name: "India", flag: "🇮🇳", region: "Asia" },
  { code: "BR", name: "Brazil", flag: "🇧🇷", region: "South America" },
  { code: "SG", name: "Singapore", flag: "🇸🇬", region: "Asia" },
  { code: "JP", name: "Japan", flag: "🇯🇵", region: "Asia" },
  { code: "MX", name: "Mexico", flag: "🇲🇽", region: "North America" },
  { code: "ZA", name: "South Africa", flag: "🇿🇦", region: "Africa" },
  { code: "AE", name: "UAE", flag: "🇦🇪", region: "Middle East" },
  { code: "ES", name: "Spain", flag: "🇪🇸", region: "Europe" },
  { code: "IT", name: "Italy", flag: "🇮🇹", region: "Europe" },
  { code: "SE", name: "Sweden", flag: "🇸🇪", region: "Europe" },
  { code: "NZ", name: "New Zealand", flag: "🇳🇿", region: "Oceania" },
  { code: "NG", name: "Nigeria", flag: "🇳🇬", region: "Africa" },
  { code: "KR", name: "South Korea", flag: "🇰🇷", region: "Asia" },
];

const AGE_GROUPS = ["13-17", "18-24", "25-34", "35-44", "45-54", "55-64", "65+"];
const INTERESTS = ["Technology","Business","Finance","Marketing","Health","Education","Retail","Travel","Food","Sports","Entertainment","Real Estate","Startups","Remote Work","Sustainability"];
const LANGUAGES = ["English","Spanish","French","German","Portuguese","Japanese","Hindi","Arabic","Dutch","Italian"];
const INCOME_LEVELS = ["Low (<$30k)","Middle ($30k-$75k)","Upper-Middle ($75k-$150k)","High (>$150k)"];
const PROMOTION_TYPES = ["Organic SEO","Local SEO","Content Marketing","Link Building","Technical SEO","PPC / Paid Search","Social Signals","PR & Outreach"];

const initTargeting = () => ({
  countries: ["US","GB","CA"],
  ageGroups: ["25-34","35-44"],
  genders: ["male","female"],
  devices: ["desktop","mobile"],
  languages: ["English"],
  interests: ["Technology","Business"],
  incomeLevel: ["Middle ($30k-$75k)","Upper-Middle ($75k-$150k)"],
  promotionTypes: ["Organic SEO","Content Marketing"],
  monthlyBudgetAlloc: { "Organic SEO": 40, "Content Marketing": 30, "Link Building": 20, "Technical SEO": 10 },
  goals: { traffic: 25000, keywords: 50, domainAuthority: 60, leads: 200 },
});

const DEMO_CLIENTS = [
  { id: 1, name: "TechNova Solutions", domain: "technova.io", industry: "SaaS", status: "active", plan: "Enterprise", avatar: "TN", score: 87, budget: 4500, since: "2024-01", pm: "Sarah K.", targeting: initTargeting() },
  { id: 2, name: "Bloom Wellness Co.", domain: "bloomwellness.com", industry: "Health", status: "active", plan: "Growth", avatar: "BW", score: 72, budget: 2800, since: "2024-03", pm: "James L.", targeting: { ...initTargeting(), countries: ["US","AU","CA"], interests: ["Health","Sustainability"] } },
  { id: 3, name: "Quantum Retail", domain: "quantumretail.store", industry: "Retail", status: "active", plan: "Enterprise", avatar: "QR", score: 91, budget: 6200, since: "2023-11", pm: "Sarah K.", targeting: { ...initTargeting(), countries: ["US","GB","DE","FR"], interests: ["Retail","Finance"] } },
  { id: 4, name: "Greenleaf Consulting", domain: "greenleaf.biz", industry: "Finance", status: "review", plan: "Starter", avatar: "GL", score: 54, budget: 1200, since: "2024-06", pm: "Mike T.", targeting: initTargeting() },
  { id: 5, name: "Stellar Eats", domain: "stellareats.com", industry: "Food", status: "active", plan: "Growth", avatar: "SE", score: 78, budget: 3100, since: "2024-02", pm: "James L.", targeting: { ...initTargeting(), countries: ["US"], interests: ["Food","Health"] } },
];

const trafficData = [
  { month: "Aug", organic: 12400, paid: 3200 }, { month: "Sep", organic: 14800, paid: 3800 },
  { month: "Oct", organic: 13200, paid: 4100 }, { month: "Nov", organic: 16900, paid: 4500 },
  { month: "Dec", organic: 15600, paid: 3900 }, { month: "Jan", organic: 19200, paid: 5200 },
  { month: "Feb", organic: 22800, paid: 5800 },
];
const radarData = [
  { metric: "On-Page", score: 82 }, { metric: "Technical", score: 74 }, { metric: "Content", score: 88 },
  { metric: "Backlinks", score: 67 }, { metric: "Speed", score: 79 }, { metric: "Social", score: 61 },
];
const keywordData = [
  { kw: "saas crm tool", pos: 3, vol: 8100, diff: 72, trend: "up" },
  { kw: "project management software", pos: 11, vol: 40500, diff: 85, trend: "up" },
  { kw: "team collaboration app", pos: 7, vol: 12200, diff: 68, trend: "stable" },
  { kw: "best saas platform", pos: 18, vol: 22000, diff: 79, trend: "down" },
  { kw: "cloud software solutions", pos: 5, vol: 6600, diff: 61, trend: "up" },
];

// ── Helpers ───────────────────────────────────────────────────────────────────
const Badge = ({ label, color = C.accent }) => (
  <span style={{ background: `${color}18`, color, border: `1px solid ${color}40`, borderRadius: 4, padding: "2px 8px", fontSize: 11, fontWeight: 600 }}>{label}</span>
);

const ScoreRing = ({ score, size = 56 }) => {
  const color = score >= 80 ? C.green : score >= 60 ? C.orange : C.red;
  const r = (size - 8) / 2, circ = 2 * Math.PI * r, dash = (score / 100) * circ;
  return (
    <svg width={size} height={size} style={{ flexShrink: 0 }}>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={`${color}20`} strokeWidth={5} />
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={5}
        strokeDasharray={`${dash} ${circ-dash}`} strokeDashoffset={circ/4} strokeLinecap="round" />
      <text x="50%" y="53%" textAnchor="middle" fill={color} fontSize={size < 45 ? 10 : 13} fontWeight="800" fontFamily="monospace">{score}</text>
    </svg>
  );
};

const StatCard = ({ icon: Icon, label, value, trend, color = C.accent }) => (
  <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, padding: "18px 20px", position: "relative", overflow: "hidden" }}>
    <div style={{ position: "absolute", top: 0, right: 0, width: 70, height: 70, background: `radial-gradient(circle at top right, ${color}18, transparent)`, borderRadius: "0 12px 0 80px" }} />
    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
      <div style={{ background: `${color}18`, borderRadius: 8, padding: 7 }}><Icon size={16} color={color} /></div>
      {trend !== undefined && <span style={{ fontSize: 11, color: trend >= 0 ? C.green : C.red, fontWeight: 600, display: "flex", alignItems: "center", gap: 2 }}>{trend >= 0 ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}{Math.abs(trend)}%</span>}
    </div>
    <div style={{ fontSize: 24, fontWeight: 800, color: C.text, fontFamily: "monospace" }}>{value}</div>
    <div style={{ fontSize: 12, color: C.muted, marginTop: 4 }}>{label}</div>
  </div>
);

const SectionTitle = ({ children, action }) => (
  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
    <h3 style={{ fontSize: 11, fontWeight: 700, color: C.muted, letterSpacing: "0.12em", textTransform: "uppercase", margin: 0 }}>{children}</h3>
    {action}
  </div>
);

const Chip = ({ label, selected, onClick, color = C.accent }) => (
  <button onClick={onClick} style={{ background: selected ? `${color}20` : C.surface, border: `1px solid ${selected ? color : C.border}`, borderRadius: 20, padding: "5px 12px", fontSize: 12, color: selected ? color : C.muted, cursor: "pointer", transition: "all 0.15s", fontWeight: selected ? 600 : 400 }}>
    {label}
  </button>
);

const Section = ({ title, children, defaultOpen = true }) => {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, overflow: "hidden" }}>
      <div onClick={() => setOpen(s => !s)} style={{ padding: "14px 20px", borderBottom: open ? `1px solid ${C.border}` : "none", display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer" }}>
        <span style={{ fontSize: 13, fontWeight: 700, color: C.text }}>{title}</span>
        {open ? <ChevronUp size={15} color={C.muted} /> : <ChevronDown size={15} color={C.muted} />}
      </div>
      {open && <div style={{ padding: 20 }}>{children}</div>}
    </div>
  );
};

// ── Targeting Editor ──────────────────────────────────────────────────────────
const TargetingEditor = ({ targeting, onChange, onSave, saved }) => {
  const toggle = (key, val) => {
    const cur = targeting[key];
    onChange({ ...targeting, [key]: cur.includes(val) ? cur.filter(v => v !== val) : [...cur, val] });
  };
  const regions = [...new Set(ALL_COUNTRIES.map(c => c.region))];
  const [cSearch, setCSearch] = useState("");
  const filtered = ALL_COUNTRIES.filter(c => c.name.toLowerCase().includes(cSearch.toLowerCase()) || c.region.toLowerCase().includes(cSearch.toLowerCase()));

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "flex", justifyContent: "flex-end", alignItems: "center", gap: 12 }}>
        {saved && <span style={{ fontSize: 12, color: C.green, display: "flex", alignItems: "center", gap: 5 }}><CheckCircle size={13} />Targeting Saved!</span>}
        <button onClick={onSave} style={{ background: C.accent, border: "none", borderRadius: 8, padding: "8px 20px", color: "#000", fontWeight: 700, fontSize: 13, cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}>
          <Save size={13} /> Save Targeting
        </button>
      </div>

      {/* GEO */}
      <Section title="🌍  Geo Targeting — Select Countries to Market To">
        <div style={{ marginBottom: 12, position: "relative" }}>
          <Search size={13} style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: C.muted }} />
          <input value={cSearch} onChange={e => setCSearch(e.target.value)} placeholder="Search countries or regions..."
            style={{ width: "100%", background: C.surface, border: `1px solid ${C.border}`, borderRadius: 7, padding: "8px 10px 8px 30px", color: C.text, fontSize: 13, outline: "none", boxSizing: "border-box" }} />
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 14 }}>
          {regions.map(r => {
            const codes = ALL_COUNTRIES.filter(c => c.region === r).map(c => c.code);
            const allSel = codes.every(c => targeting.countries.includes(c));
            return (
              <button key={r} onClick={() => onChange({ ...targeting, countries: allSel ? targeting.countries.filter(c => !codes.includes(c)) : [...new Set([...targeting.countries, ...codes])] })}
                style={{ background: allSel ? `${C.accent2}20` : C.surface, border: `1px solid ${allSel ? C.accent2 : C.border}`, borderRadius: 6, padding: "4px 10px", fontSize: 11, color: allSel ? C.accent2 : C.muted, cursor: "pointer", fontWeight: 600 }}>
                {r}
              </button>
            );
          })}
          <button onClick={() => onChange({ ...targeting, countries: ALL_COUNTRIES.map(c => c.code) })} style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 6, padding: "4px 10px", fontSize: 11, color: C.muted, cursor: "pointer" }}>Select All</button>
          <button onClick={() => onChange({ ...targeting, countries: [] })} style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 6, padding: "4px 10px", fontSize: 11, color: C.red, cursor: "pointer" }}>Clear All</button>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(190px,1fr))", gap: 8 }}>
          {filtered.map(c => {
            const sel = targeting.countries.includes(c.code);
            return (
              <button key={c.code} onClick={() => toggle("countries", c.code)}
                style={{ background: sel ? `${C.accent}10` : C.surface, border: `1px solid ${sel ? C.accent : C.border}`, borderRadius: 8, padding: "8px 12px", display: "flex", alignItems: "center", gap: 8, cursor: "pointer", transition: "all 0.15s", textAlign: "left" }}>
                <span style={{ fontSize: 16 }}>{c.flag}</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: sel ? C.accent : C.text, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{c.name}</div>
                  <div style={{ fontSize: 10, color: C.muted }}>{c.region}</div>
                </div>
                {sel && <CheckCircle size={12} color={C.accent} />}
              </button>
            );
          })}
        </div>
        {targeting.countries.length > 0 && (
          <div style={{ marginTop: 12, padding: "10px 14px", background: C.surface, borderRadius: 8, fontSize: 12, color: C.muted }}>
            <span style={{ color: C.accent, fontWeight: 700 }}>{targeting.countries.length} countries</span> selected:{" "}
            {targeting.countries.map(code => ALL_COUNTRIES.find(c => c.code === code)?.flag).join(" ")}
          </div>
        )}
      </Section>

      {/* Demographics */}
      <Section title="👥  Demographics">
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div>
            <label style={{ fontSize: 11, color: C.muted, display: "block", marginBottom: 10, textTransform: "uppercase", letterSpacing: "0.08em" }}>Target Age Groups</label>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>{AGE_GROUPS.map(ag => <Chip key={ag} label={ag} selected={targeting.ageGroups.includes(ag)} onClick={() => toggle("ageGroups", ag)} />)}</div>
          </div>
          <div>
            <label style={{ fontSize: 11, color: C.muted, display: "block", marginBottom: 10, textTransform: "uppercase", letterSpacing: "0.08em" }}>Gender</label>
            <div style={{ display: "flex", gap: 8 }}>
              {[{ val: "male", label: "♂ Male" }, { val: "female", label: "♀ Female" }, { val: "other", label: "⚧ Other" }].map(g => <Chip key={g.val} label={g.label} selected={targeting.genders.includes(g.val)} onClick={() => toggle("genders", g.val)} />)}
            </div>
          </div>
          <div>
            <label style={{ fontSize: 11, color: C.muted, display: "block", marginBottom: 10, textTransform: "uppercase", letterSpacing: "0.08em" }}>Income Level</label>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>{INCOME_LEVELS.map(il => <Chip key={il} label={il} selected={targeting.incomeLevel.includes(il)} onClick={() => toggle("incomeLevel", il)} color={C.green} />)}</div>
          </div>
          <div>
            <label style={{ fontSize: 11, color: C.muted, display: "block", marginBottom: 10, textTransform: "uppercase", letterSpacing: "0.08em" }}>Languages</label>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>{LANGUAGES.map(l => <Chip key={l} label={l} selected={targeting.languages.includes(l)} onClick={() => toggle("languages", l)} color={C.orange} />)}</div>
          </div>
        </div>
      </Section>

      {/* Devices */}
      <Section title="📱  Device Targeting">
        <div style={{ display: "flex", gap: 14 }}>
          {[{ val: "desktop", label: "Desktop", icon: Monitor }, { val: "mobile", label: "Mobile", icon: Smartphone }, { val: "tablet", label: "Tablet", icon: Tablet }].map(d => {
            const sel = targeting.devices.includes(d.val);
            return (
              <button key={d.val} onClick={() => toggle("devices", d.val)}
                style={{ flex: 1, background: sel ? `${C.accent}12` : C.surface, border: `2px solid ${sel ? C.accent : C.border}`, borderRadius: 10, padding: "16px 12px", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 8, transition: "all 0.15s" }}>
                <d.icon size={24} color={sel ? C.accent : C.muted} />
                <span style={{ fontSize: 13, fontWeight: 600, color: sel ? C.accent : C.muted }}>{d.label}</span>
                {sel && <CheckCircle size={14} color={C.accent} />}
              </button>
            );
          })}
        </div>
      </Section>

      {/* Interests */}
      <Section title="🎯  Audience Interests">
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>{INTERESTS.map(i => <Chip key={i} label={i} selected={targeting.interests.includes(i)} onClick={() => toggle("interests", i)} color={C.accent2} />)}</div>
      </Section>

      {/* Promotion */}
      <Section title="🚀  Promotion Strategy">
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div>
            <label style={{ fontSize: 11, color: C.muted, display: "block", marginBottom: 10, textTransform: "uppercase", letterSpacing: "0.08em" }}>Promotion Types</label>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>{PROMOTION_TYPES.map(pt => <Chip key={pt} label={pt} selected={targeting.promotionTypes.includes(pt)} onClick={() => toggle("promotionTypes", pt)} color={C.green} />)}</div>
          </div>
          <div>
            <label style={{ fontSize: 11, color: C.muted, display: "block", marginBottom: 12, textTransform: "uppercase", letterSpacing: "0.08em" }}>Budget Allocation (%)</label>
            {Object.entries(targeting.monthlyBudgetAlloc).map(([key, pct]) => (
              <div key={key} style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 10 }}>
                <span style={{ fontSize: 12, color: C.text, width: 160, flexShrink: 0 }}>{key}</span>
                <input type="range" min={0} max={100} value={pct}
                  onChange={e => onChange({ ...targeting, monthlyBudgetAlloc: { ...targeting.monthlyBudgetAlloc, [key]: parseInt(e.target.value) } })}
                  style={{ flex: 1, accentColor: C.accent }} />
                <span style={{ fontSize: 12, color: C.accent, fontFamily: "monospace", width: 35, textAlign: "right" }}>{pct}%</span>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Goals */}
      <Section title="📈  Campaign Goals">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 14 }}>
          {[
            { key: "traffic", label: "Monthly Traffic Target", suffix: "visits/mo" },
            { key: "keywords", label: "Keywords in Top 10", suffix: "keywords" },
            { key: "domainAuthority", label: "Domain Authority Target", suffix: "DA score" },
            { key: "leads", label: "Monthly Leads Goal", suffix: "leads/mo" },
          ].map(g => (
            <div key={g.key}>
              <label style={{ fontSize: 11, color: C.muted, display: "block", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.08em" }}>{g.label}</label>
              <div style={{ display: "flex", alignItems: "center", background: C.surface, border: `1px solid ${C.border}`, borderRadius: 7, overflow: "hidden" }}>
                <input type="number" value={targeting.goals[g.key]}
                  onChange={e => onChange({ ...targeting, goals: { ...targeting.goals, [g.key]: parseInt(e.target.value)||0 } })}
                  style={{ flex: 1, background: "transparent", border: "none", padding: "8px 12px", color: C.text, fontSize: 13, outline: "none" }} />
                <span style={{ padding: "0 10px", fontSize: 11, color: C.muted, borderLeft: `1px solid ${C.border}`, lineHeight: "36px", whiteSpace: "nowrap" }}>{g.suffix}</span>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
};

// ── Client Detail ─────────────────────────────────────────────────────────────
const ClientDetail = ({ client, onUpdate, setView }) => {
  const [tab, setTab] = useState("overview");
  const [targeting, setTargeting] = useState(client.targeting);
  const [saved, setSaved] = useState(false);
  const [editInfo, setEditInfo] = useState(false);
  const [info, setInfo] = useState({ name: client.name, domain: client.domain, budget: client.budget, plan: client.plan, pm: client.pm });

  useEffect(() => { setTargeting(client.targeting); setInfo({ name: client.name, domain: client.domain, budget: client.budget, plan: client.plan, pm: client.pm }); }, [client.id]);

  const handleSaveTargeting = () => {
    onUpdate({ ...client, targeting });
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };
  const handleSaveInfo = () => {
    onUpdate({ ...client, ...info, budget: parseInt(info.budget) || client.budget });
    setEditInfo(false);
  };

  const tabs = ["overview", "targeting", "keywords", "reports"];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {/* Header */}
      <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, padding: "20px 24px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse at 70% 50%, ${C.accent}08, transparent)`, pointerEvents: "none" }} />
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ background: `${C.accent}20`, borderRadius: 12, width: 56, height: 56, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, fontWeight: 900, color: C.accent, flexShrink: 0 }}>
            {client.avatar}
          </div>
          <div style={{ flex: 1 }}>
            {editInfo ? (
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
                {[{ k: "name", w: 160 }, { k: "domain", w: 140 }, { k: "budget", w: 100 }, { k: "pm", w: 120 }].map(f => (
                  <input key={f.k} value={info[f.k]} onChange={e => setInfo(p => ({...p, [f.k]: e.target.value}))}
                    style={{ width: f.w, background: C.surface, border: `1px solid ${f.k === "name" ? C.accent : C.border}`, borderRadius: 6, padding: "5px 10px", color: C.text, fontSize: f.k === "name" ? 15 : 13, fontWeight: f.k === "name" ? 700 : 400, outline: "none" }} />
                ))}
                <select value={info.plan} onChange={e => setInfo(p => ({...p, plan: e.target.value}))}
                  style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 6, padding: "5px 10px", color: C.text, fontSize: 13, outline: "none" }}>
                  {["Starter","Growth","Enterprise"].map(p => <option key={p}>{p}</option>)}
                </select>
                <button onClick={handleSaveInfo} style={{ background: C.green, border: "none", borderRadius: 6, padding: "6px 14px", color: "#000", fontWeight: 700, fontSize: 12, cursor: "pointer" }}>Save</button>
                <button onClick={() => setEditInfo(false)} style={{ background: "transparent", border: `1px solid ${C.border}`, borderRadius: 6, padding: "6px 12px", color: C.muted, fontSize: 12, cursor: "pointer" }}>Cancel</button>
              </div>
            ) : (
              <>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <h2 style={{ margin: 0, fontSize: 19, fontWeight: 800, color: C.text }}>{client.name}</h2>
                  <button onClick={() => setEditInfo(true)} style={{ background: "transparent", border: `1px solid ${C.border}`, borderRadius: 6, padding: "3px 10px", color: C.muted, fontSize: 11, cursor: "pointer", display: "flex", alignItems: "center", gap: 4 }}><Edit3 size={10} /> Edit</button>
                </div>
                <div style={{ display: "flex", gap: 14, marginTop: 5, flexWrap: "wrap" }}>
                  <span style={{ fontSize: 12, color: C.muted, display: "flex", alignItems: "center", gap: 4 }}><Globe size={11} />{client.domain}</span>
                  <span style={{ fontSize: 12, color: C.muted, display: "flex", alignItems: "center", gap: 4 }}><DollarSign size={11} />${client.budget.toLocaleString()}/mo</span>
                  <span style={{ fontSize: 12, color: C.muted, display: "flex", alignItems: "center", gap: 4 }}><Clock size={11} />Since {client.since}</span>
                  <span style={{ fontSize: 12, color: C.muted, display: "flex", alignItems: "center", gap: 4 }}><Users size={11} />PM: {client.pm}</span>
                </div>
              </>
            )}
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
            <ScoreRing score={client.score} size={56} />
            <Badge label={client.plan} color={C.accent2} />
          </div>
        </div>
      </div>

      {/* Targeting Summary Bar */}
      <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 10, padding: "11px 18px", display: "flex", gap: 20, flexWrap: "wrap", alignItems: "center" }}>
        <span style={{ fontSize: 11, color: C.muted, textTransform: "uppercase", letterSpacing: "0.08em", flexShrink: 0 }}>Targeting:</span>
        <span style={{ fontSize: 12, color: C.text }}>🌍 <strong style={{ color: C.accent }}>{client.targeting.countries.length}</strong> countries</span>
        <span style={{ fontSize: 12, color: C.text }}>👥 Ages <strong style={{ color: C.green }}>{client.targeting.ageGroups.join(", ") || "All"}</strong></span>
        <span style={{ fontSize: 12, color: C.text }}>📱 <strong style={{ color: C.orange }}>{client.targeting.devices.join(", ")}</strong></span>
        <span style={{ fontSize: 12, color: C.text }}>🎯 <strong style={{ color: C.accent2 }}>{client.targeting.interests.slice(0,3).join(", ")}{client.targeting.interests.length > 3 ? ` +${client.targeting.interests.length-3}` : ""}</strong></span>
        <button onClick={() => setTab("targeting")} style={{ marginLeft: "auto", background: "transparent", border: `1px solid ${C.accent}60`, borderRadius: 6, padding: "4px 12px", color: C.accent, fontSize: 11, cursor: "pointer", display: "flex", alignItems: "center", gap: 5 }}>
          <Sliders size={11} /> Edit Targeting
        </button>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", gap: 2, background: C.surface, border: `1px solid ${C.border}`, borderRadius: 8, padding: 4, width: "fit-content" }}>
        {tabs.map(t => (
          <button key={t} onClick={() => setTab(t)}
            style={{ background: tab === t ? C.accent : "transparent", border: "none", borderRadius: 6, padding: "7px 18px", color: tab === t ? "#000" : C.muted, fontWeight: tab === t ? 700 : 500, fontSize: 12, cursor: "pointer", textTransform: "capitalize", transition: "all 0.15s" }}>
            {t === "targeting" ? "🎯 Targeting" : t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      {/* Overview */}
      {tab === "overview" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14 }}>
            <StatCard icon={Eye} label="Monthly Sessions" value="22.8k" trend={19} color={C.accent} />
            <StatCard icon={TrendingUp} label="Avg Keyword Rank" value="#11.4" trend={8} color={C.green} />
            <StatCard icon={Link} label="Backlinks" value="710" trend={14} color={C.accent2} />
            <StatCard icon={Activity} label="Domain Authority" value="48" trend={4} color={C.orange} />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 18 }}>
            <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, padding: 20 }}>
              <SectionTitle>Organic Traffic Growth</SectionTitle>
              <ResponsiveContainer width="100%" height={190}>
                <AreaChart data={trafficData}>
                  <defs><linearGradient id="og" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor={C.accent} stopOpacity={0.3} /><stop offset="95%" stopColor={C.accent} stopOpacity={0} /></linearGradient></defs>
                  <CartesianGrid strokeDasharray="3 3" stroke={C.border} vertical={false} />
                  <XAxis dataKey="month" tick={{ fill: C.muted, fontSize: 10 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: C.muted, fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={v => `${(v/1000).toFixed(0)}k`} />
                  <Tooltip contentStyle={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 8, color: C.text }} />
                  <Area type="monotone" dataKey="organic" stroke={C.accent} strokeWidth={2} fill="url(#og)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, padding: 20 }}>
              <SectionTitle>SEO Health</SectionTitle>
              <ResponsiveContainer width="100%" height={190}>
                <RadarChart data={radarData}>
                  <PolarGrid stroke={C.border} />
                  <PolarAngleAxis dataKey="metric" tick={{ fill: C.muted, fontSize: 9 }} />
                  <Radar dataKey="score" stroke={C.accent} fill={C.accent} fillOpacity={0.2} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, padding: 20 }}>
            <SectionTitle>Goal Progress</SectionTitle>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14 }}>
              {[
                { label: "Traffic", current: 22800, goal: client.targeting.goals.traffic, color: C.accent },
                { label: "Keywords Top 10", current: 31, goal: client.targeting.goals.keywords, color: C.green },
                { label: "Domain Authority", current: 48, goal: client.targeting.goals.domainAuthority, color: C.accent2 },
                { label: "Monthly Leads", current: 142, goal: client.targeting.goals.leads, color: C.orange },
              ].map(g => {
                const pct = Math.min(100, Math.round((g.current / Math.max(1, g.goal)) * 100));
                return (
                  <div key={g.label} style={{ background: C.surface, borderRadius: 10, padding: 14 }}>
                    <div style={{ fontSize: 11, color: C.muted, marginBottom: 8 }}>{g.label}</div>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                      <span style={{ fontSize: 16, fontWeight: 800, color: C.text, fontFamily: "monospace" }}>{g.current.toLocaleString()}</span>
                      <span style={{ fontSize: 11, color: C.muted }}>/ {g.goal.toLocaleString()}</span>
                    </div>
                    <div style={{ background: C.border, borderRadius: 4, height: 6, overflow: "hidden", marginBottom: 4 }}>
                      <div style={{ width: `${pct}%`, height: "100%", background: g.color, borderRadius: 4 }} />
                    </div>
                    <span style={{ fontSize: 11, color: g.color, fontWeight: 700 }}>{pct}% of goal</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {tab === "targeting" && <TargetingEditor targeting={targeting} onChange={setTargeting} onSave={handleSaveTargeting} saved={saved} />}

      {tab === "keywords" && (
        <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, padding: 22 }}>
          <SectionTitle>Keyword Rankings</SectionTitle>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ borderBottom: `1px solid ${C.border}` }}>
                {["Keyword","Position","Volume","Difficulty","Trend"].map(h => (
                  <th key={h} style={{ textAlign: "left", padding: "0 12px 12px", fontSize: 11, color: C.muted, fontWeight: 600, textTransform: "uppercase" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {keywordData.map((kw, i) => (
                <tr key={i} style={{ borderBottom: `1px solid ${C.border}20` }}
                  onMouseEnter={e => e.currentTarget.style.background = C.highlight}
                  onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                  <td style={{ padding: "11px 12px", fontSize: 13, color: C.text, fontFamily: "monospace" }}>{kw.kw}</td>
                  <td style={{ padding: "11px 12px" }}>
                    <span style={{ background: kw.pos<=5 ? `${C.green}20` : kw.pos<=15 ? `${C.orange}20` : `${C.red}20`, color: kw.pos<=5 ? C.green : kw.pos<=15 ? C.orange : C.red, border: `1px solid ${kw.pos<=5?C.green:kw.pos<=15?C.orange:C.red}40`, borderRadius: 4, padding: "2px 8px", fontSize: 12, fontWeight: 700, fontFamily: "monospace" }}>#{kw.pos}</span>
                  </td>
                  <td style={{ padding: "11px 12px", fontSize: 12, color: C.text, fontFamily: "monospace" }}>{kw.vol.toLocaleString()}</td>
                  <td style={{ padding: "11px 12px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <div style={{ flex: 1, background: C.border, borderRadius: 4, height: 6 }}><div style={{ width: `${kw.diff}%`, height: "100%", background: `linear-gradient(90deg, ${C.green}, ${C.red})`, borderRadius: 4 }} /></div>
                      <span style={{ fontSize: 11, color: C.muted, width: 24 }}>{kw.diff}</span>
                    </div>
                  </td>
                  <td style={{ padding: "11px 12px", fontSize: 16, color: kw.trend==="up" ? C.green : kw.trend==="down" ? C.red : C.muted }}>{kw.trend==="up" ? "↑" : kw.trend==="down" ? "↓" : "→"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === "reports" && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14 }}>
          {[
            { title: "Monthly SEO Report", icon: FileText, color: C.accent },
            { title: "Geo Performance Report", icon: Globe, color: C.green },
            { title: "Demographic Analysis", icon: Users, color: C.accent2 },
            { title: "Backlink Audit", icon: Link, color: C.orange },
            { title: "Technical SEO Audit", icon: Cpu, color: "#f472b6" },
            { title: "ROI & Goal Summary", icon: DollarSign, color: C.green },
          ].map((r, i) => (
            <div key={i} style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, padding: 20, display: "flex", gap: 14, cursor: "pointer", transition: "border-color 0.2s" }}
              onMouseEnter={e => e.currentTarget.style.borderColor = `${r.color}60`}
              onMouseLeave={e => e.currentTarget.style.borderColor = C.border}>
              <div style={{ background: `${r.color}18`, borderRadius: 8, padding: 10, flexShrink: 0 }}><r.icon size={18} color={r.color} /></div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 700, color: C.text, marginBottom: 8 }}>{r.title}</div>
                <button style={{ background: "transparent", border: `1px solid ${r.color}60`, borderRadius: 5, padding: "4px 12px", color: r.color, fontSize: 11, cursor: "pointer", display: "flex", alignItems: "center", gap: 5 }}><Download size={10} />Generate</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// ── Dashboard ─────────────────────────────────────────────────────────────────
const Dashboard = ({ clients, setView, setSelectedClient }) => {
  const total = clients.reduce((a, c) => a + c.budget, 0);
  const avgScore = Math.round(clients.reduce((a, c) => a + c.score, 0) / clients.length);
  const allCountries = [...new Set(clients.flatMap(c => c.targeting.countries))].length;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16 }}>
        <StatCard icon={Users} label="Active Clients" value={clients.length} trend={18} color={C.accent} />
        <StatCard icon={DollarSign} label="Monthly Revenue" value={`$${(total/1000).toFixed(1)}k`} trend={12} color={C.green} />
        <StatCard icon={TrendingUp} label="Avg SEO Score" value={avgScore} trend={5} color={C.accent2} />
        <StatCard icon={Globe} label="Countries Targeted" value={allCountries} trend={3} color={C.orange} />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 20 }}>
        <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, padding: 20 }}>
          <SectionTitle>Portfolio Traffic</SectionTitle>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={trafficData}>
              <defs><linearGradient id="dash_og" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor={C.accent} stopOpacity={0.3}/><stop offset="95%" stopColor={C.accent} stopOpacity={0}/></linearGradient></defs>
              <CartesianGrid strokeDasharray="3 3" stroke={C.border} vertical={false} />
              <XAxis dataKey="month" tick={{ fill: C.muted, fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: C.muted, fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `${(v/1000).toFixed(0)}k`} />
              <Tooltip contentStyle={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 8, color: C.text }} />
              <Area type="monotone" dataKey="organic" stroke={C.accent} strokeWidth={2} fill="url(#dash_og)" name="Organic" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, padding: 20 }}>
          <SectionTitle>Top Clients</SectionTitle>
          {[...clients].sort((a, b) => b.score - a.score).map((c, i) => (
            <div key={c.id} onClick={() => { setSelectedClient(c); setView("client"); }}
              style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px", borderRadius: 8, cursor: "pointer", marginBottom: 4 }}
              onMouseEnter={e => e.currentTarget.style.background = C.highlight}
              onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
              <span style={{ color: C.muted, fontSize: 11, fontFamily: "monospace", width: 16 }}>#{i+1}</span>
              <div style={{ background: `${C.accent}20`, borderRadius: 6, width: 30, height: 30, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 800, color: C.accent, flexShrink: 0 }}>{c.avatar}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: C.text, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{c.name}</div>
                <div style={{ fontSize: 10, color: C.muted }}>{c.targeting.countries.length} countries targeted</div>
              </div>
              <ScoreRing score={c.score} size={36} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ── Clients List ──────────────────────────────────────────────────────────────
const ClientsList = ({ clients, setClients, setView, setSelectedClient }) => {
  const [search, setSearch] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ name: "", domain: "", industry: "", plan: "Starter", budget: "", pm: "" });
  const filtered = clients.filter(c => c.name.toLowerCase().includes(search.toLowerCase()) || c.domain.toLowerCase().includes(search.toLowerCase()));

  const addClient = () => {
    if (!form.name || !form.domain) return;
    setClients(p => [...p, { id: Date.now(), name: form.name, domain: form.domain, industry: form.industry||"Other", status: "active", plan: form.plan, avatar: form.name.split(" ").map(w=>w[0]).join("").slice(0,2).toUpperCase(), score: 50, budget: parseInt(form.budget)||0, since: new Date().toISOString().slice(0,7), pm: form.pm||"Unassigned", targeting: initTargeting() }]);
    setForm({ name: "", domain: "", industry: "", plan: "Starter", budget: "", pm: "" });
    setShowAdd(false);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div style={{ display: "flex", gap: 12 }}>
        <div style={{ flex: 1, position: "relative" }}>
          <Search size={13} style={{ position: "absolute", left: 11, top: "50%", transform: "translateY(-50%)", color: C.muted }} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search clients..."
            style={{ width: "100%", background: C.card, border: `1px solid ${C.border}`, borderRadius: 8, padding: "9px 12px 9px 32px", color: C.text, fontSize: 13, outline: "none", boxSizing: "border-box" }} />
        </div>
        <button onClick={() => setShowAdd(s => !s)} style={{ display: "flex", alignItems: "center", gap: 6, background: C.accent, border: "none", borderRadius: 8, padding: "9px 18px", color: "#000", fontWeight: 700, fontSize: 13, cursor: "pointer" }}>
          <Plus size={15} /> Add Client
        </button>
      </div>
      {showAdd && (
        <div style={{ background: C.card, border: `1px solid ${C.accent}40`, borderRadius: 12, padding: 22 }}>
          <h3 style={{ margin: "0 0 16px", color: C.text, fontSize: 14, fontWeight: 700 }}>New Client</h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12 }}>
            {[{ k:"name", l:"Company Name *", p:"Acme Corp" }, { k:"domain", l:"Domain *", p:"acme.com" }, { k:"industry", l:"Industry", p:"SaaS / Health..." }, { k:"budget", l:"Monthly Budget", p:"2500" }, { k:"pm", l:"Account Manager", p:"Sarah K." }].map(f => (
              <div key={f.k}>
                <label style={{ fontSize: 10, color: C.muted, display: "block", marginBottom: 5, textTransform: "uppercase" }}>{f.l}</label>
                <input value={form[f.k]} onChange={e => setForm(p => ({...p, [f.k]: e.target.value}))} placeholder={f.p}
                  style={{ width: "100%", background: C.surface, border: `1px solid ${C.border}`, borderRadius: 6, padding: "8px 10px", color: C.text, fontSize: 13, outline: "none", boxSizing: "border-box" }} />
              </div>
            ))}
            <div>
              <label style={{ fontSize: 10, color: C.muted, display: "block", marginBottom: 5, textTransform: "uppercase" }}>Plan</label>
              <select value={form.plan} onChange={e => setForm(p => ({...p, plan: e.target.value}))}
                style={{ width: "100%", background: C.surface, border: `1px solid ${C.border}`, borderRadius: 6, padding: "8px 10px", color: C.text, fontSize: 13, outline: "none", boxSizing: "border-box" }}>
                {["Starter","Growth","Enterprise"].map(p => <option key={p}>{p}</option>)}
              </select>
            </div>
          </div>
          <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
            <button onClick={addClient} style={{ background: C.accent, border: "none", borderRadius: 7, padding: "8px 20px", color: "#000", fontWeight: 700, fontSize: 13, cursor: "pointer" }}>Save Client</button>
            <button onClick={() => setShowAdd(false)} style={{ background: "transparent", border: `1px solid ${C.border}`, borderRadius: 7, padding: "8px 16px", color: C.muted, fontSize: 13, cursor: "pointer" }}>Cancel</button>
          </div>
        </div>
      )}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px,1fr))", gap: 14 }}>
        {filtered.map(client => (
          <div key={client.id} onClick={() => { setSelectedClient(client); setView("client"); }}
            style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, padding: 18, cursor: "pointer", transition: "all 0.2s" }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = `${C.accent}60`; e.currentTarget.style.boxShadow = `0 0 20px ${C.accent}10`; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = C.border; e.currentTarget.style.boxShadow = "none"; }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
              <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                <div style={{ background: `${C.accent}20`, borderRadius: 8, width: 40, height: 40, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 900, color: C.accent }}>{client.avatar}</div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: C.text }}>{client.name}</div>
                  <div style={{ fontSize: 11, color: C.muted }}>{client.domain}</div>
                </div>
              </div>
              <ScoreRing score={client.score} size={42} />
            </div>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 10 }}>
              <Badge label={client.plan} color={client.plan==="Enterprise" ? C.accent2 : client.plan==="Growth" ? C.accent : C.muted} />
              <Badge label={client.status==="active" ? "Active" : "Review"} color={client.status==="active" ? C.green : C.orange} />
            </div>
            <div style={{ fontSize: 11, color: C.muted, display: "flex", gap: 12 }}>
              <span>🌍 {client.targeting.countries.length} countries</span>
              <span>🎯 {client.targeting.interests.length} interests</span>
              <span style={{ marginLeft: "auto", color: C.green, fontWeight: 700, fontFamily: "monospace" }}>${client.budget.toLocaleString()}/mo</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ── Main App ──────────────────────────────────────────────────────────────────
export default function App() {
  const [view, setView] = useState("dashboard");
  const [clients, setClients] = useState(DEMO_CLIENTS);
  const [selectedClient, setSelectedClient] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const handleUpdateClient = (updated) => {
    setClients(p => p.map(c => c.id === updated.id ? updated : c));
    setSelectedClient(updated);
  };

  const nav = [
    { key: "dashboard", label: "Dashboard", icon: BarChart2 },
    { key: "clients", label: "Clients", icon: Users },
    { key: "settings", label: "Settings", icon: Settings },
  ];

  const getTitle = () => {
    if (view === "client" && selectedClient) return selectedClient.name;
    return nav.find(n => n.key === view)?.label || view;
  };

  return (
    <div style={{ display: "flex", height: "100vh", background: C.bg, color: C.text, fontFamily: "'DM Sans','Segoe UI',sans-serif", overflow: "hidden" }}>
      <div style={{ width: sidebarOpen ? 210 : 60, background: C.surface, borderRight: `1px solid ${C.border}`, display: "flex", flexDirection: "column", transition: "width 0.25s", flexShrink: 0 }}>
        <div style={{ padding: "18px 14px", borderBottom: `1px solid ${C.border}`, display: "flex", alignItems: "center", gap: 10, overflow: "hidden" }}>
          <div style={{ background: `linear-gradient(135deg, ${C.accent}, ${C.accent2})`, borderRadius: 8, width: 32, height: 32, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><TrendingUp size={15} color="#fff" /></div>
          {sidebarOpen && <div><div style={{ fontSize: 13, fontWeight: 800, color: C.text, whiteSpace: "nowrap" }}>RankForge</div><div style={{ fontSize: 10, color: C.muted }}>SEO Platform</div></div>}
        </div>
        <nav style={{ flex: 1, padding: "10px 8px", display: "flex", flexDirection: "column", gap: 2 }}>
          {nav.map(item => {
            const active = view === item.key || (item.key === "clients" && view === "client");
            return (
              <button key={item.key} onClick={() => setView(item.key)}
                style={{ display: "flex", alignItems: "center", gap: 10, padding: "9px 12px", borderRadius: 8, border: "none", background: active ? `${C.accent}18` : "transparent", color: active ? C.accent : C.muted, cursor: "pointer", textAlign: "left", transition: "all 0.15s", width: "100%", overflow: "hidden" }}
                onMouseEnter={e => { if (!active) e.currentTarget.style.background = C.highlight; }}
                onMouseLeave={e => { if (!active) e.currentTarget.style.background = "transparent"; }}>
                <item.icon size={17} style={{ flexShrink: 0 }} />
                {sidebarOpen && <span style={{ fontSize: 13, fontWeight: active ? 700 : 400, whiteSpace: "nowrap" }}>{item.label}</span>}
              </button>
            );
          })}
        </nav>
        <div style={{ padding: "10px 8px", borderTop: `1px solid ${C.border}` }}>
          <button onClick={() => setSidebarOpen(s => !s)} style={{ background: "transparent", border: "none", color: C.muted, cursor: "pointer", width: "100%", display: "flex", alignItems: "center", gap: 10, padding: "8px 12px", borderRadius: 8 }}>
            <Menu size={15} />{sidebarOpen && <span style={{ fontSize: 12 }}>Collapse</span>}
          </button>
        </div>
      </div>

      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        <div style={{ background: C.surface, borderBottom: `1px solid ${C.border}`, padding: "0 22px", height: 54, display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            {view === "client" && <button onClick={() => setView("clients")} style={{ background: "transparent", border: "none", color: C.muted, cursor: "pointer", fontSize: 13, display: "flex", alignItems: "center", gap: 4, padding: "4px 8px", borderRadius: 6 }}
              onMouseEnter={e => e.currentTarget.style.background = C.highlight}
              onMouseLeave={e => e.currentTarget.style.background = "transparent"}>Clients <ChevronRight size={13} /></button>}
            <h1 style={{ margin: 0, fontSize: 15, fontWeight: 800, color: C.text }}>{getTitle()}</h1>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, background: C.card, border: `1px solid ${C.border}`, borderRadius: 8, padding: "5px 12px" }}>
            <div style={{ width: 24, height: 24, borderRadius: "50%", background: `linear-gradient(135deg, ${C.accent}, ${C.accent2})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 800, color: "#fff" }}>A</div>
            {sidebarOpen && <span style={{ fontSize: 13, fontWeight: 600, color: C.text }}>Admin</span>}
          </div>
        </div>
        <div style={{ flex: 1, overflow: "auto", padding: 22 }}>
          {view === "dashboard" && <Dashboard clients={clients} setView={setView} setSelectedClient={setSelectedClient} />}
          {view === "clients" && <ClientsList clients={clients} setClients={setClients} setView={setView} setSelectedClient={setSelectedClient} />}
          {view === "client" && selectedClient && <ClientDetail client={selectedClient} onUpdate={handleUpdateClient} setView={setView} />}
          {view === "settings" && (
            <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, padding: 40, textAlign: "center" }}>
              <Settings size={36} color={C.muted} style={{ margin: "0 auto 14px" }} />
              <h2 style={{ color: C.text }}>Platform Settings</h2>
              <p style={{ color: C.muted, fontSize: 14 }}>API keys, team management & billing — coming soon.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}