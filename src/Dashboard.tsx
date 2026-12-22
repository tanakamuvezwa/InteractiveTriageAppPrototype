import { useState } from "react"

type Props = { onStart: () => void; onTools: () => void; onGuide: () => void }
type Panel = "home" | "progress"

function Brand() {
  return <div className="dash-brand"><span className="dash-brand__mark"><i/><i/><i/></span><b>Pulsely</b></div>
}

const details: Record<string, string> = {
  "Heart rate": "72 beats per minute, a sample resting reading. Real heart-rate interpretation depends on context and should not replace medical care.",
  Sleep: "7 hours, 24 minutes, shown as illustrative sleep data. Actual sleep tracking requires a connected device.",
  "Your wellness pulse": "A playful sample score for this presentation. It is not a medical measurement, health assessment, or validated wellness score.",
  Steps: "4,821 sample steps. Pulsely is not connected to a phone pedometer or wearable.",
}

function ProgressPanel() {
  const [period, setPeriod] = useState("Week")
  const [category, setCategory] = useState("Overview")
  const list = category === "Sleep" ? [34, 58, 44, 72, 62, 84, 76] : category === "Activity" ? [28, 48, 69, 45, 80, 61, 92] : category === "Stress" ? [76, 55, 62, 39, 52, 30, 41] : [32, 44, 40, 66, 53, 76, 83]
  const points = list.map((value, i) => (i * 96) + "," + (150 - value * 1.15)).join(" ")
  return <section className="dash-progress-view">
    <div className="dash-progress-head"><div><span className="dash-kicker">YOUR WELLNESS TRENDS</span><h2>Little steps add up.</h2><p>A gentle snapshot of your recent routines.</p></div><div className="dash-period">{["Week", "Month"].map(x => <button className={period === x ? "is-active" : ""} key={x} onClick={() => setPeriod(x)}>{x}</button>)}</div></div>
    <div className="dash-filters">{["Overview", "Activity", "Sleep", "Stress"].map(x => <button className={category === x ? "is-active" : ""} key={x} onClick={() => setCategory(x)}>{x}</button>)}</div>
    <article className="dash-chart-card"><div className="dash-chart-title"><span><b>{category === "Overview" ? "Your rhythm" : category + " rhythm"}</b><small>Demo trend · Last {period.toLowerCase()}</small></span><strong>↗ 12%</strong></div><div className="dash-chart"><div className="dash-chart-y"><span>100</span><span>75</span><span>50</span><span>25</span></div><svg viewBox="0 0 576 150" preserveAspectRatio="none" aria-label={category + " demo trend"}><defs><linearGradient id="dashFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#79cabc" stopOpacity=".3"/><stop offset="100%" stopColor="#79cabc" stopOpacity="0"/></linearGradient></defs><polygon points={"0,150 " + points + " 576,150"} fill="url(#dashFill)"/><polyline points={points} fill="none" stroke="#4ca697" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/></svg></div><div className="dash-chart-x">{(period === "Week" ? ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] : ["Week 1", "Week 2", "Week 3", "Week 4"]).map(d => <span key={d}>{d}</span>)}</div></article>
    <div className="dash-streaks"><article><span>✦</span><small>YOUR STREAK</small><b>4 days of check-ins</b><p>Showing up for yourself counts.</p></article><article><span>♡</span><small>THIS WEEK</small><b>Most consistent: sleep</b><p>Your routine is finding its rhythm.</p></article></div>
    <p className="dash-demo-note">ⓘ All readings and trends are sample presentation data.</p>
  </section>
}

export default function Dashboard({ onStart, onTools, onGuide }: Props) {
  const [panel, setPanel] = useState<Panel>("home")
  const [water, setWater] = useState(1.6)
  const [selected, setSelected] = useState("")
  const showDetail = (name: string) => setSelected(name)
  return <main className="screen new-dashboard">
    <header className="nd-header"><div className="nd-brand-row"><Brand/><span className="nd-demo-badge"><i/>GUEST DEMO</span><button className="nd-profile" onClick={() => showDetail("Guest profile")} aria-label="Guest profile">A<span/></button></div>
      <div className="nd-greeting"><div><small>MONDAY, DECEMBER 15</small><h1>Good morning, Alex <span>☀️</span></h1><p>Your daily wellness snapshot is ready.</p></div><button onClick={() => showDetail("Guest profile")} className="nd-profile nd-profile--large" aria-label="Guest profile">A<span/></button></div>
      <nav className="nd-topnav"><button className={panel === "home" ? "active" : ""} onClick={() => setPanel("home")}>Overview</button><button className={panel === "progress" ? "active" : ""} onClick={() => setPanel("progress")}>My progress</button><button className="nd-ai-tab" onClick={onGuide}>✦ AI assistant <i>NEW</i></button></nav>
    </header>
    <div className="nd-scroll">{panel === "progress" ? <ProgressPanel/> : <>
      <section className="nd-main-grid">
        <article className="nd-score"><div className="nd-score-top"><div><span className="dash-kicker">YOUR WELLNESS PULSE</span><h2>A balanced start.</h2></div><button onClick={() => showDetail("Your wellness pulse")} aria-label="About wellness score">···</button></div>
          <div className="nd-score-row"><div className="nd-gauge"><svg viewBox="0 0 200 120" aria-label="Demo wellness score 82 out of 100"><defs><linearGradient id="ndGradient" x1="0" x2="1"><stop offset="0" stopColor="#b77fe5"/><stop offset=".55" stopColor="#f49abd"/><stop offset="1" stopColor="#e7cc65"/></linearGradient></defs><path d="M25 100 A75 75 0 0 1 175 100" fill="none" stroke="#eeebf2" strokeWidth="12" strokeLinecap="round"/><path d="M25 100 A75 75 0 0 1 159 55" fill="none" stroke="url(#ndGradient)" strokeWidth="12" strokeLinecap="round"/><circle cx="159" cy="55" r="7" fill="#77d5a2" stroke="#fff" strokeWidth="4"/></svg><div><strong>82</strong><span>/100</span><small>Daily wellness score</small></div></div><div className="nd-score-summary"><span>↑ 6 pts</span><p>Your routines look steady. Small habits make a difference.</p><button onClick={() => setPanel("progress")}>See your progress <b>→</b></button></div></div><div className="nd-score-scale"><small>LOW</small><span><i/></span><small>THRIVING</small></div><small className="nd-sample-caption">Illustrative demo score · not a health measurement</small>\n+        </article>
        <div className="nd-vitals">
          <button className="nd-vital nd-vital--rose" onClick={() => showDetail("Heart rate")}><span className="nd-vital-icon">♡</span><small>HEART RATE <i>↗</i></small><b>72 <em>BPM</em></b><label>Resting · sample</label><svg viewBox="0 0 120 24" preserveAspectRatio="none"><path d="M0 17 L9 17 L14 5 L20 21 L27 12 L34 15 L41 15 L47 8 L53 19 L61 15 L70 16 L78 10 L83 18 L90 14 L100 16 L110 9 L120 13"/></svg></button>
          <button className="nd-vital nd-vital--blue" onClick={() => showDetail("Sleep")}><span className="nd-vital-icon">☾</span><small>SLEEP <i>↗</i></small><b>7<em>h</em> 24<em>m</em></b><label>Last night · sample</label><svg viewBox="0 0 120 24" preserveAspectRatio="none"><path d="M0 15 C10 15 8 8 17 8 S25 20 36 17 S48 5 58 9 S69 18 80 13 S94 6 101 11 S112 18 120 9"/></svg></button>
          <button className="nd-vital nd-vital--cyan" onClick={() => setWater(Math.min(3, Number((water + .25).toFixed(2))))}><span className="nd-vital-icon">◉</span><small>HYDRATION <i>+250 ML</i></small><b>{water.toFixed(1)}<em>L</em></b><label>Tap to log a glass</label><div className="nd-meter"><i style={{width: Math.min(100, water / 2.2 * 100) + "%"}}/></div></button>
          <button className="nd-vital nd-vital--amber" onClick={() => showDetail("Steps")}><span className="nd-vital-icon">⌁</span><small>DAILY STEPS <i>↗</i></small><b>4,821</b><label>of 8,000 step goal</label><div className="nd-meter"><i style={{width:"60%"}}/></div></button>
        </div>
      </section>
      <section className="nd-lower"><button className="nd-ai-card" onClick={onGuide}><span className="nd-ai-orb">✦</span><span className="nd-ai-copy"><small>YOUR AI HEALTH COMPANION <i>DEMO</i></small><b>A little nudge, just for you</b><span>You’re building a nice rhythm. Want to explore one small reset for today?</span></span><strong>Chat with Pulsely <b>→</b></strong></button>
        <div className="nd-actions"><button onClick={onStart}><span>＋</span><b>Check a symptom</b><small>Guided · ~2 min</small></button><button onClick={onTools}><span>✧</span><b>Everyday relief</b><small>Gentle ideas to try</small></button><button onClick={onTools}><span>☾</span><b>Mind & sleep</b><small>Reset and recharge</small></button><button onClick={onTools}><span>▤</span><b>Medicine guide</b><small>Safer OTC basics</small></button></div>
      </section><p className="nd-disclaimer">ⓘ Sample dashboard for presentation only. Not connected to a health device or medical record.</p>
    </>}</div>
    <nav className="nd-bottom-nav"><button className={panel === "home" ? "active" : ""} onClick={() => setPanel("home")}><span>⌂</span>Home</button><button onClick={onStart}><span>♡</span>Check-in</button><button onClick={onGuide}><span>✦</span>AI Guide</button><button className={panel === "progress" ? "active" : ""} onClick={() => setPanel("progress")}><span>⌁</span>Progress</button><button onClick={onTools}><span>◌</span>Tools</button></nav>
    {selected && <div className="nd-modal-bg" onClick={() => setSelected("")}><section className="nd-modal" onClick={e => e.stopPropagation()}><span className="nd-modal-grab"/><button className="nd-modal-x" onClick={() => setSelected("")}>×</button><small>DEMO HEALTH DATA</small><h2>{selected}</h2><p>{details[selected] || "This is a guest demo profile. No personal information is stored or connected."}</p><button className="nd-modal-done" onClick={() => setSelected("")}>Got it</button></section></div>}
  </main>
}
