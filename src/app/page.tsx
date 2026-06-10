"use client";

import {
  Activity,
  Bell,
  Box,
  Check,
  ChevronDown,
  Clock3,
  Cloud,
  Code2,
  Database,
  FileSpreadsheet,
  GitBranch,
  HelpCircle,
  History,
  Mail,
  Menu,
  MessageSquare,
  Minus,
  MoreHorizontal,
  Play,
  Plus,
  Search,
  Settings,
  SlidersHorizontal,
  Sparkles,
  Trash2,
  Webhook,
  X,
  Zap,
} from "lucide-react";
import { useState } from "react";

type NodeId = "trigger" | "filter" | "slack";

const nodes = {
  trigger: {
    eyebrow: "TRIGGER",
    title: "New customer",
    description: "When a row is added",
    icon: Database,
    color: "blue",
  },
  filter: {
    eyebrow: "CONDITION",
    title: "Check plan",
    description: "Plan is Pro or Business",
    icon: GitBranch,
    color: "amber",
  },
  slack: {
    eyebrow: "ACTION",
    title: "Send message",
    description: "Post to #new-customers",
    icon: MessageSquare,
    color: "violet",
  },
} as const;

const stepLibrary = [
  { name: "Slack", detail: "Send a channel message", icon: MessageSquare, color: "violet" },
  { name: "Email", detail: "Send an email", icon: Mail, color: "red" },
  { name: "Webhook", detail: "Call an API endpoint", icon: Webhook, color: "blue" },
  { name: "PostgreSQL", detail: "Query your database", icon: Database, color: "cyan" },
  { name: "Google Sheets", detail: "Add a spreadsheet row", icon: FileSpreadsheet, color: "green" },
  { name: "Code", detail: "Run TypeScript", icon: Code2, color: "slate" },
];

export default function Home() {
  const [selected, setSelected] = useState<NodeId>("slack");
  const [active, setActive] = useState(true);
  const [zoom, setZoom] = useState(100);
  const [tab, setTab] = useState<"builder" | "runs">("builder");
  const [panelOpen, setPanelOpen] = useState(false);
  const [saved, setSaved] = useState(false);
  const [testing, setTesting] = useState(false);
  const [query, setQuery] = useState("");

  const selectedNode = nodes[selected];
  const SelectedIcon = selectedNode.icon;
  const visibleSteps = stepLibrary.filter((step) =>
    `${step.name} ${step.detail}`.toLowerCase().includes(query.toLowerCase()),
  );

  function testWorkflow() {
    setTesting(true);
    window.setTimeout(() => setTesting(false), 1200);
  }

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-mark"><Zap size={18} fill="currentColor" /></span>
          <span>Relay</span>
        </div>

        <nav className="primary-nav" aria-label="Primary navigation">
          <a className="nav-link active" href="#"><Box size={18} /> Workflows</a>
          <a className="nav-link" href="#"><History size={18} /> Run history</a>
          <a className="nav-link" href="#"><SlidersHorizontal size={18} /> Connections</a>
          <a className="nav-link" href="#"><Sparkles size={18} /> Templates</a>
        </nav>

        <div className="sidebar-bottom">
          <div className="usage-card">
            <div className="usage-title"><span>Monthly runs</span><span>24%</span></div>
            <div className="progress"><span /></div>
            <p>2,438 of 10,000 runs</p>
            <button>View usage</button>
          </div>
          <a className="nav-link" href="#"><HelpCircle size={18} /> Help & docs</a>
          <a className="nav-link" href="#"><Settings size={18} /> Settings</a>
          <button className="profile">
            <span className="avatar">JW</span>
            <span><strong>Jordan Wells</strong><small>Acme Inc.</small></span>
            <MoreHorizontal size={17} />
          </button>
        </div>
      </aside>

      <section className="workspace">
        <header className="topbar">
          <button className="mobile-menu" aria-label="Open navigation"><Menu size={20} /></button>
          <div className="workflow-name">
            <div className="workflow-icon"><Zap size={19} /></div>
            <div>
              <div className="title-row"><h1>Welcome new customers</h1><ChevronDown size={15} /></div>
              <p>Last saved just now</p>
            </div>
          </div>
          <div className="top-actions">
            <div className="status-toggle">
              <button
                className={active ? "switch on" : "switch"}
                onClick={() => setActive(!active)}
                aria-label={active ? "Deactivate workflow" : "Activate workflow"}
                aria-pressed={active}
              ><span /></button>
              <span>{active ? "Active" : "Inactive"}</span>
            </div>
            <button className="icon-button" aria-label="Notifications"><Bell size={18} /></button>
            <button className="button secondary" onClick={testWorkflow}>
              {testing ? <span className="spinner" /> : <Play size={16} fill="currentColor" />}
              {testing ? "Running..." : "Test"}
            </button>
            <button className="button primary" onClick={() => setSaved(true)}>
              {saved ? <Check size={17} /> : null}{saved ? "Saved" : "Save workflow"}
            </button>
          </div>
        </header>

        <div className="tabs">
          <button className={tab === "builder" ? "active" : ""} onClick={() => setTab("builder")}>Builder</button>
          <button className={tab === "runs" ? "active" : ""} onClick={() => setTab("runs")}>Runs <span>128</span></button>
        </div>

        {tab === "builder" ? (
          <div className="builder">
            <section className="canvas" aria-label="Workflow canvas">
              <div className="canvas-meta">
                <span><Cloud size={14} /> All changes saved</span>
              </div>

              <div className="flow">
                <WorkflowNode id="trigger" selected={selected === "trigger"} onSelect={setSelected} />
                <Connector label="Then" />
                <WorkflowNode id="filter" selected={selected === "filter"} onSelect={setSelected} />
                <Connector label="If yes" branch />
                <WorkflowNode id="slack" selected={selected === "slack"} onSelect={setSelected} />
                <button className="add-step" onClick={() => setPanelOpen(true)}><Plus size={18} /> Add another step</button>
              </div>

              <div className="zoom-control">
                <button onClick={() => setZoom(Math.max(50, zoom - 10))} aria-label="Zoom out"><Minus size={16} /></button>
                <span>{zoom}%</span>
                <button onClick={() => setZoom(Math.min(150, zoom + 10))} aria-label="Zoom in"><Plus size={16} /></button>
              </div>
            </section>

            <aside className="config-panel">
              <div className="panel-head">
                <div className={`app-icon ${selectedNode.color}`}><SelectedIcon size={20} /></div>
                <div><span>{selectedNode.eyebrow}</span><h2>{selectedNode.title}</h2></div>
                <button aria-label="Close configuration"><X size={18} /></button>
              </div>

              <div className="panel-body">
                <div className="notice"><Check size={16} /><span><strong>Slack is connected</strong><small>Acme Workspace</small></span></div>
                <label>Channel</label>
                <button className="select-field"><span># new-customers</span><ChevronDown size={16} /></button>
                <label>Message</label>
                <div className="message-editor">
                  <div className="token-row"><span>Hi team! We have a new customer:</span></div>
                  <div className="token-row"><span className="token">Customer name</span></div>
                  <div className="token-row"><span>just signed up for the</span> <span className="token">Plan</span> <span>plan.</span></div>
                  <div className="editor-tools"><button aria-label="Insert variable"><Plus size={14} /> Variable</button><span>142 / 4,000</span></div>
                </div>

                <button className="advanced">Advanced options <ChevronDown size={16} /></button>
              </div>

              <div className="panel-footer">
                <button className="delete"><Trash2 size={16} /> Delete step</button>
                <button className="button primary small" onClick={() => setSaved(true)}><Check size={16} /> Done</button>
              </div>
            </aside>
          </div>
        ) : (
          <Runs />
        )}
      </section>

      {panelOpen && (
        <div className="drawer-backdrop" onClick={() => setPanelOpen(false)}>
          <aside className="step-drawer" onClick={(event) => event.stopPropagation()}>
            <div className="drawer-head">
              <div><span>BUILD YOUR WORKFLOW</span><h2>Add a step</h2></div>
              <button onClick={() => setPanelOpen(false)} aria-label="Close step library"><X size={20} /></button>
            </div>
            <div className="search"><Search size={17} /><input autoFocus value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search apps and actions..." /></div>
            <p className="section-label">POPULAR</p>
            <div className="step-list">
              {visibleSteps.map((step) => {
                const Icon = step.icon;
                return <button key={step.name} onClick={() => setPanelOpen(false)}>
                  <span className={`app-icon ${step.color}`}><Icon size={19} /></span>
                  <span><strong>{step.name}</strong><small>{step.detail}</small></span>
                  <Plus size={17} />
                </button>;
              })}
            </div>
          </aside>
        </div>
      )}
    </main>
  );
}

function WorkflowNode({ id, selected, onSelect }: { id: NodeId; selected: boolean; onSelect: (id: NodeId) => void }) {
  const node = nodes[id];
  const Icon = node.icon;
  return (
    <button className={`workflow-node ${selected ? "selected" : ""}`} onClick={() => onSelect(id)}>
      <span className={`app-icon ${node.color}`}><Icon size={20} /></span>
      <span className="node-copy"><small>{node.eyebrow}</small><strong>{node.title}</strong><span>{node.description}</span></span>
      <MoreHorizontal size={18} />
      <span className="node-check"><Check size={12} /></span>
    </button>
  );
}

function Connector({ label, branch = false }: { label: string; branch?: boolean }) {
  return <div className="connector"><span className={branch ? "branch-label" : ""}>{label}</span><i /></div>;
}

function Runs() {
  const runs = [
    ["Today, 10:42 AM", "Completed", "1.2s", "Webhook"],
    ["Today, 9:16 AM", "Completed", "0.9s", "Webhook"],
    ["Yesterday, 4:03 PM", "Completed", "1.4s", "Manual test"],
    ["Yesterday, 11:28 AM", "Failed", "0.6s", "Webhook"],
  ];
  return (
    <div className="runs-view">
      <div className="runs-header"><div><h2>Run history</h2><p>See every execution of this workflow.</p></div><button className="button secondary"><Activity size={16} /> View live activity</button></div>
      <div className="runs-table">
        <div className="run-row heading"><span>Started</span><span>Status</span><span>Duration</span><span>Trigger</span><span /></div>
        {runs.map((run) => <div className="run-row" key={run[0]}>
          <span><Clock3 size={15} />{run[0]}</span>
          <span className={`run-status ${run[1].toLowerCase()}`}>{run[1]}</span>
          <span>{run[2]}</span><span>{run[3]}</span><button aria-label="View run"><ChevronDown size={16} /></button>
        </div>)}
      </div>
    </div>
  );
}
