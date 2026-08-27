import { useEffect, useState } from "react";
import "./App.css";

const menuItems = [
  { name: "Dashboard", icon: "⌂" },
  { name: "AI Generator", icon: "✦" },
  { name: "TikTok Accounts", icon: "♪" },
  { name: "Scheduler", icon: "◷" },
  { name: "Posts", icon: "▣" },
  { name: "Analytics", icon: "◒" },
  { name: "Settings", icon: "⚙" },
];

function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem("theme") !== "light"
  );
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  const changePage = (page) => {
    setActivePage(page);
    setMobileMenu(false);
  };

  return (
    <div className={darkMode ? "app dark-mode" : "app light-mode"}>
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      {mobileMenu && (
        <div className="mobile-overlay" onClick={() => setMobileMenu(false)} />
      )}

      <aside className={`sidebar ${mobileMenu ? "mobile-open" : ""}`}>
        <div className="brand">
          <div className="brand-mark">
            <span>AI</span>
            <i />
          </div>
          <div className="brand-copy">
            <strong>AI TikTok</strong>
            <span>AGENT STUDIO</span>
          </div>
          <button className="mobile-close" onClick={() => setMobileMenu(false)}>×</button>
        </div>

        <div className="menu-label">WORKSPACE</div>
        <nav>
          {menuItems.map((item) => (
            <button
              key={item.name}
              className={`nav-item ${activePage === item.name ? "active" : ""}`}
              onClick={() => changePage(item.name)}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-text">{item.name}</span>
              {activePage === item.name && <span className="nav-glow" />}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="agent-box">
            <div className="agent-avatar">✦</div>
            <div>
              <strong>AI Agent</strong>
              <p><span className="status-dot" /> System ready</p>
            </div>
            <span className="agent-live">LIVE</span>
          </div>
          <div className="version">AI TikTok Agent • v1.0</div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div className="page-heading">
            <button className="mobile-menu-btn" onClick={() => setMobileMenu(true)}>☰</button>
            <div>
              <div className="eyebrow">AI AUTOMATION CONTROL CENTER</div>
              <h1>{activePage}</h1>
              <p>Build, schedule and manage your TikTok content with AI.</p>
            </div>
          </div>

          <div className="top-actions">
            <button className="icon-btn search-btn" title="Search">⌕</button>
            <button
              className="theme-toggle"
              onClick={() => setDarkMode(!darkMode)}
              title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {darkMode ? "☀" : "☾"}
            </button>
            <button className="icon-btn notification" title="Notifications">
              ◔<span />
            </button>
            <div className="profile">
              <div className="avatar">Z</div>
              <div className="profile-info">
                <strong>Admin</strong>
                <small>Administrator</small>
              </div>
              <span className="profile-chevron">⌄</span>
            </div>
          </div>
        </header>

        <div className="page-transition" key={activePage}>
          {activePage === "Dashboard" && <Dashboard onNavigate={changePage} />}
          {activePage === "AI Generator" && <AIGenerator />}
          {activePage === "TikTok Accounts" && <TikTokAccounts />}
          {activePage === "Scheduler" && <Scheduler />}
          {activePage === "Posts" && <Posts />}
          {activePage === "Analytics" && <Analytics />}
          {activePage === "Settings" && <Settings />}
        </div>
      </main>
    </div>
  );
}

function Dashboard({ onNavigate }) {
  return (
    <>
      <section className="hero">
        <div className="hero-grid-glow" />
        <div className="hero-content">
          <div className="badge"><span className="pulse" /> AI SYSTEM ONLINE <b>●</b></div>
          <h2>Turn ideas into<br /><span>viral TikTok content.</span></h2>
          <p>
            Generate scripts, visuals and captions with AI, then schedule
            everything from one intelligent automation workspace.
          </p>
          <div className="hero-buttons">
            <button className="primary-btn" onClick={() => onNavigate("AI Generator")}>✦ Generate Content <span>→</span></button>
            <button className="secondary-btn" onClick={() => onNavigate("Scheduler")}>◷ Configure Agent</button>
          </div>
          <div className="hero-trust">
            <span>✦ Gemini ready</span>
            <span>✓ OAuth secure</span>
            <span>⚡ Auto scheduling</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-grid" />
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="orbit orbit-three" />
          <div className="ai-core">
            <div className="core-ring" />
            <strong>AI</strong>
            <small>AGENT</small>
          </div>
          <div className="floating-card card-one">
            <span>✦</span><div><strong>AI Generated</strong><small>Content ready</small></div>
          </div>
          <div className="floating-card card-two">
            <span>✓</span><div><strong>Auto Posted</strong><small>Successfully</small></div>
          </div>
          <div className="floating-card card-three">
            <span>◷</span><div><strong>Next Post</strong><small>Today • 08:00 PM</small></div>
          </div>
          <div className="particle p1" /><div className="particle p2" /><div className="particle p3" />
        </div>
      </section>

      <section className="stats">
        <Stat title="Posts Today" value="0" icon="▣" description="No posts yet" trend="Ready" />
        <Stat title="Successful" value="0" icon="✓" description="Successfully posted" trend="100%" />
        <Stat title="Failed" value="0" icon="!" description="Need attention" trend="Clean" />
        <Stat title="Connected Accounts" value="0 / 2" icon="♪" description="TikTok accounts" trend="2 slots" />
      </section>

      <section className="dashboard-grid">
        <div className="panel agent-panel">
          <PanelHeader title="Agent Status" subtitle="Automation overview" action={<span className="online-badge"><i /> Online</span>} />
          <div className="agent-status">
            <div className="big-ai-icon"><span>✦</span></div>
            <div>
              <h3>Agent is ready</h3>
              <p>Connect your accounts and configure your posting schedule to start hands-free automation.</p>
              <div className="mini-progress"><span /></div>
              <small>System health <b>Excellent</b></small>
            </div>
          </div>
          <div className="next-post">
            <div><span>Next scheduled post</span><strong>Not scheduled</strong></div>
            <div className="clock-icon">◷</div>
          </div>
        </div>

        <div className="panel">
          <PanelHeader title="TikTok Accounts" subtitle="Manage connected accounts" action={<button className="small-btn" onClick={() => onNavigate("TikTok Accounts")}>+ Connect</button>} />
          <Account number="01" />
          <Account number="02" />
        </div>
      </section>

      <section className="panel activity-panel">
        <PanelHeader title="Recent Activity" subtitle="Latest automation activity" action={<button className="view-btn" onClick={() => onNavigate("Posts")}>View All →</button>} />
        <div className="activity-empty">
          <div className="empty-icon"><span>◴</span></div>
          <h3>No activity yet</h3>
          <p>Your AI agent activity will appear here once you start generating and posting content.</p>
          <button className="ghost-btn" onClick={() => onNavigate("AI Generator")}>Create your first post</button>
        </div>
      </section>
    </>
  );
}

function AIGenerator() {
  const [language, setLanguage] = useState("Urdu");
  const [category, setCategory] = useState("General Knowledge");
  const [imageStyle, setImageStyle] = useState("Cinematic Realistic");
  const [topic, setTopic] = useState("");
  const [generating, setGenerating] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const generate = async () => {
    if (!topic.trim()) {
      setError("Please enter a topic / idea first.");
      return;
    }

    setGenerating(true);
    setError("");
    setResult(null);

    try {
      const response = await fetch("http://localhost:3001/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic, language, category, imageStyle }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Gemini request failed");
      }

      setResult(data.data);
    } catch (err) {
      console.error("AI generation error:", err);
      setError(err.message || "Could not connect to the AI server.");
    } finally {
      setGenerating(false);
    }
  };

  return (
    <section className="page-section">
      <SectionTitle title="AI Content Generator" subtitle="Create TikTok-ready scripts, visuals and captions using artificial intelligence." />
      <div className="generator-grid">
        <div className="panel generator-form">
          <div className="panel-kicker">CONTENT ENGINE <span>01</span></div>
          <h3>Tell the AI what to create</h3>
          <label>Topic / Idea</label>
          <textarea value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="Example: 5 amazing facts about Pakistan that most people don't know..." />
          <div className="form-row">
            <div><label>Language</label><select value={language} onChange={(e) => setLanguage(e.target.value)}><option>Urdu</option><option>Pashto</option><option>English</option></select></div>
            <div><label>Category</label><select value={category} onChange={(e) => setCategory(e.target.value)}><option>General Knowledge</option><option>Pakistan</option><option>Science</option><option>History</option><option>Technology</option><option>Islamic Knowledge</option><option>Motivation</option><option>Facts</option></select></div>
          </div>
          <label>Image Style</label>
          <select value={imageStyle} onChange={(e) => setImageStyle(e.target.value)}><option>Cinematic Realistic</option><option>3D Professional</option><option>Educational Poster</option><option>Minimal Modern</option><option>News Style</option></select>
          <div className="generator-options"><span>✦ Smart Hook</span><span>♢ Hashtags</span><span>♪ Caption</span><span>▣ Visual Prompt</span></div>
          {error && <div className="ai-error" role="alert">⚠ {error}</div>}
          <button className="primary-btn full-btn" onClick={generate} disabled={generating}>{generating ? "◌ Generating..." : "✦ Generate with AI"} <span>→</span></button>
        </div>

        <div className="panel preview-panel">
          <div className="preview-header"><div><div className="panel-kicker">LIVE PREVIEW</div><h3>Content Preview</h3></div><span className="waiting"><i /> {generating ? "Generating" : result ? "Generated" : "Waiting"}</span></div>
          {result ? (
            <div className="ai-result">
              <div className="result-section"><small>TITLE</small><h3>{result.title}</h3></div>
              <div className="result-section"><small>CAPTION</small><p>{result.caption}</p></div>
              <div className="result-section"><small>HASHTAGS</small><p>{Array.isArray(result.hashtags) ? result.hashtags.join(" ") : result.hashtags}</p></div>
              <div className="result-section"><small>IMAGE PROMPT</small><p>{result.imagePrompt}</p></div>
              <div className="result-section"><small>IMAGE TEXT</small><p>{result.shortText}</p></div>
            </div>
          ) : (
            <div className={`image-placeholder ${generating ? "is-generating" : ""}`}>
              <div className="preview-orbit" />
              <div className="placeholder-ai">AI</div>
              <h3>{generating ? "Creating your content..." : "Ready to generate"}</h3>
              <p>{generating ? "Gemini is preparing your title, caption, hashtags and visual prompt." : "Your AI-generated content will appear here."}</p>
              <div className="preview-lines"><span /><span /><span /></div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function TikTokAccounts() {
  return (
    <section className="page-section">
      <SectionTitle title="TikTok Accounts" subtitle="Connect and manage your TikTok accounts securely." action={<button className="primary-btn">+ Connect Account</button>} />
      <div className="accounts-grid"><LargeAccount number="01" /><LargeAccount number="02" /></div>
      <div className="security-note"><div className="security-icon">🔐</div><div><strong>Secure OAuth Authentication</strong><p>Your TikTok password will never be stored. Accounts are connected through official authorization.</p></div><span>PROTECTED</span></div>
    </section>
  );
}

function Scheduler() {
  const [enabled, setEnabled] = useState(false);
  return (
    <section className="page-section">
      <SectionTitle title="Auto Posting Scheduler" subtitle="Control when your AI agent creates and publishes content." action={<Switch enabled={enabled} setEnabled={setEnabled} />} />
      <div className="scheduler-grid">
        <div className="panel">
          <div className="panel-kicker">AUTOMATION RULES <span>02</span></div>
          <h3>Posting schedule</h3>
          <div className="setting-row"><div><strong>Automatic Posting</strong><span>Enable or disable scheduled publishing</span></div><Switch enabled={enabled} setEnabled={setEnabled} /></div>
          <label>Posting Interval</label><select><option>Every 1 Hour</option><option>Every 2 Hours</option><option>Every 3 Hours</option><option>Every 6 Hours</option><option>Every 12 Hours</option></select>
          <div className="form-row"><div><label>Start Time</label><input type="time" defaultValue="08:00" /></div><div><label>End Time</label><input type="time" defaultValue="23:00" /></div></div>
          <button className="primary-btn full-btn">Save Schedule <span>✓</span></button>
        </div>
        <div className="panel schedule-preview"><PanelHeader title="Schedule Preview" subtitle="Your current automation plan" />
          <ScheduleCard label="Status" value={enabled ? "Automation active" : "Paused"} active={enabled} />
          <ScheduleCard label="Next Post" value="Not scheduled" />
          <ScheduleCard label="Interval" value="Every 1 hour" />
          <ScheduleCard label="Active Accounts" value="0 / 2" />
        </div>
      </div>
    </section>
  );
}

function Posts() {
  const tabs = ["All", "Drafts", "Scheduled", "Published", "Failed"];
  const [activeTab, setActiveTab] = useState("All");
  return (
    <section className="page-section">
      <SectionTitle title="Posts" subtitle="Manage all generated and published content." action={<button className="primary-btn">+ New Content</button>} />
      <div className="tabs">{tabs.map((tab) => <button key={tab} className={`tab ${activeTab === tab ? "active" : ""}`} onClick={() => setActiveTab(tab)}>{tab}</button>)}</div>
      <div className="panel posts-empty"><div className="empty-icon">▣</div><h3>No {activeTab.toLowerCase()} posts</h3><p>Generated content and posting history will appear here.</p><button className="ghost-btn">✦ Generate Content</button></div>
    </section>
  );
}

function Analytics() {
  return (
    <section className="page-section">
      <SectionTitle title="Analytics" subtitle="Monitor your AI automation performance." action={<select className="period-select"><option>Last 7 Days</option><option>Last 30 Days</option><option>Last 90 Days</option></select>} />
      <div className="stats analytics-stats">
        <Stat title="Total Posts" value="0" icon="▣" description="All time" trend="+0%" />
        <Stat title="Success Rate" value="0%" icon="✓" description="Publishing success" trend="Stable" />
        <Stat title="Total Views" value="0" icon="◉" description="TikTok views" trend="+0%" />
        <Stat title="Engagement" value="0" icon="♥" description="Total engagement" trend="+0%" />
      </div>
      <div className="panel chart-panel"><PanelHeader title="Posting Activity" subtitle="Posts over the selected period" action={<span className="chart-legend"><i /> Posts</span>} />
        <div className="fake-chart">{[24, 44, 30, 68, 48, 82, 62, 90, 72, 58, 76, 94].map((h, i) => <div key={i} style={{ "--h": `${h}%` }}><span /></div>)}</div>
        <div className="chart-labels"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span></div>
      </div>
    </section>
  );
}

function Settings() {
  return (
    <section className="page-section">
      <SectionTitle title="Settings" subtitle="Configure your AI TikTok Agent." />
      <div className="settings-grid">
        <div className="panel"><div className="panel-kicker">AI CONFIGURATION <span>03</span></div><h3>Agent preferences</h3>
          <label>AI Provider</label><select><option>Google Gemini</option></select>
          <label>Default Language</label><select><option>Urdu</option><option>Pashto</option><option>English</option></select>
          <label>Default Category</label><select><option>General Knowledge</option><option>Pakistan</option><option>Science</option><option>Technology</option></select>
          <button className="primary-btn">Save Changes <span>✓</span></button>
        </div>
        <div className="panel"><div className="panel-kicker">SECURITY <span>04</span></div><h3>Protection status</h3>
          <SecurityItem title="Admin Authentication" text="Enabled" badge="Secure" />
          <SecurityItem title="TikTok OAuth" text="Official authorization" badge="Ready" />
          <SecurityItem title="API Keys" text="Server-side secrets" badge="Protected" />
        </div>
      </div>
    </section>
  );
}

function SectionTitle({ title, subtitle, action }) {
  return <div className="section-title"><div><div className="section-kicker">CONTROL PANEL</div><h2>{title}</h2><p>{subtitle}</p></div>{action}</div>;
}

function PanelHeader({ title, subtitle, action }) {
  return <div className="panel-header"><div><h3>{title}</h3><p>{subtitle}</p></div>{action}</div>;
}

function Stat({ title, value, icon, description, trend }) {
  return <div className="stat-card"><div className="stat-icon">{icon}</div><div className="stat-content"><span>{title}</span><strong>{value}</strong><small>{description}</small></div><em>{trend}</em></div>;
}

function Account({ number }) {
  return <div className="account"><div className="account-avatar">♪</div><div className="account-info"><strong>TikTok Account {number}</strong><span><i /> Not connected</span></div><button className="connect-btn">Connect</button></div>;
}

function LargeAccount({ number }) {
  return <div className="panel large-account"><div className="large-account-top"><div className="large-tiktok-icon">♪</div><div><span>ACCOUNT {number}</span><h3>TikTok Account {number}</h3></div><b>0%</b></div><div className="not-connected"><i /> Not Connected</div><p>Connect your TikTok account using official OAuth authorization.</p><div className="account-features"><span>🔒 Secure</span><span>⚡ Fast</span><span>✓ Official</span></div><button className="primary-btn full-btn">Connect TikTok <span>→</span></button></div>;
}

function Switch({ enabled, setEnabled }) {
  return <button className={`switch ${enabled ? "switch-on" : ""}`} onClick={() => setEnabled(!enabled)} aria-label="Toggle automation"><div /></button>;
}

function ScheduleCard({ label, value, active }) {
  return <div className="schedule-card"><span>{label}</span><strong>{value}</strong>{active !== undefined && <i className={active ? "active" : ""}>{active ? "LIVE" : "PAUSED"}</i>}</div>;
}

function SecurityItem({ title, text, badge }) {
  return <div className="security-item"><div><strong>{title}</strong><span>{text}</span></div><span className="secure-badge">{badge}</span></div>;
}

export default App;
