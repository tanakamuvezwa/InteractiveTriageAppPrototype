import { useState } from "react"
import Dashboard from "./Dashboard"

type IconName = "arrow" | "back" | "check" | "chevron" | "clock" | "clinic" | "info" | "location" | "shield" | "spark" | "warning"
type AnswerKey = "duration" | "severity" | "redFlags"
type Answers = Record<AnswerKey, string>

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, React.ReactNode> = {
    arrow: <><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></>, back: <><path d="m15 18-6-6 6-6"/><path d="M9 12h10"/></>,
    check: <path d="m5 12 4 4L19 7"/>, chevron: <path d="m9 18 6-6-6-6"/>,
    clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
    clinic: <><path d="M4 21V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v16"/><path d="M2 21h20M9 7h6M12 4v6M8 21v-5h8v5"/></>,
    info: <><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></>,
    location: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
    shield: <><path d="M12 22s8-3.5 8-10V5l-8-3-8 3v7c0 6.5 8 10 8 10Z"/><path d="m9 12 2 2 4-5"/></>,
    spark: <><path d="m12 3 1.2 3.8L17 8l-3.8 1.2L12 13l-1.2-3.8L7 8l3.8-1.2L12 3Z"/><path d="m18 14 .8 2.2L21 17l-2.2.8L18 20l-.8-2.2L15 17l2.2-.8L18 14Z"/></>,
    warning: <><path d="M10.3 3.7 2.7 17a2 2 0 0 0 1.7 3h15.2a2 2 0 0 0 1.7-3L13.7 3.7a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4M12 17h.01"/></>,
  }
  return <svg aria-hidden="true" className="icon" height={size} viewBox="0 0 24 24" width={size}>{paths[name]}</svg>
}

function Logo({ compact = false }: { compact?: boolean }) {
  return <div className={`logo ${compact ? "logo--compact" : ""}`}><span className="logo__mark" aria-hidden="true"><span/><span/><span/></span><span>Pulsely</span></div>
}

function Button({ children, onClick, variant = "primary", className = "" }: { children: React.ReactNode; onClick: () => void; variant?: "primary" | "secondary" | "quick"; className?: string }) {
  return <button className={`button button--${variant} ${className}`} onClick={onClick} type="button">{children}</button>
}

function PulselyBuddy({ onStart, onTools, onGuide }: { onStart: () => void; onTools: () => void; onGuide: () => void }) {
  const [open, setOpen] = useState(false)
  return <aside className={`pulsely-buddy ${open ? "is-open" : ""}`} aria-label="Pulsely assistant">
    {open && <div className="buddy-menu"><p>What would you like to do?</p><button onClick={onStart}><span>♡</span> Check a symptom <Icon name="chevron" size={15}/></button><button onClick={onTools}><span>✦</span> Find a small reset <Icon name="chevron" size={15}/></button><button onClick={onGuide}><span><Icon name="spark" size={15}/></span> Ask me anything <Icon name="chevron" size={15}/></button></div>}
    <button className="buddy-prompt" type="button" onClick={() => setOpen(!open)}><span className="buddy-status"/><strong>Hey! What would you like to do?</strong><small>Tap me and let’s figure it out ✨</small></button>
    <button className="buddy-button" type="button" onClick={() => setOpen(!open)} aria-label={open ? "Close Pulsely assistant" : "Ask Pulsely what to do"} aria-expanded={open}><span className="buddy-halo"/><span className="buddy-robot"><i className="buddy-antenna"/><i className="buddy-ear buddy-ear--left"/><i className="buddy-ear buddy-ear--right"/><span className="buddy-face"><i className="buddy-eye buddy-eye--left"/><i className="buddy-eye buddy-eye--right"/><i className="buddy-cheek buddy-cheek--left"/><i className="buddy-cheek buddy-cheek--right"/><i className="buddy-smile"/></span><i className="buddy-body"><i/></i><i className="buddy-arm buddy-arm--left"/><i className="buddy-arm buddy-arm--right"/></span><span className="buddy-spark buddy-spark--one">✦</span><span className="buddy-spark buddy-spark--two">✧</span></button>
  </aside>
}

function Login({ onGuest }: { onGuest: () => void }) {
  return <main className="screen login-screen"><div className="login-top"><span className="demo-tag"><i/> PRESENTATION DEMO</span><span className="login-secure"><Icon name="shield" size={15}/> Private session</span></div>
    <div className="login-layout"><section className="login-hero"><div className="login-orb-scene"><div className="login-orb-ring login-orb-ring--one"/><div className="login-orb-ring login-orb-ring--two"/><div className="login-orb"><div className="login-orb__mark"><span/><span/><span/></div><i className="login-orb__spark login-orb__spark--one"/><i className="login-orb__spark login-orb__spark--two"/></div><span className="login-orb-label">YOUR AI HEALTH COMPANION</span></div><div><Logo/><h1>Care starts with a conversation.</h1><p>A little clarity, a little calm, and helpful next steps—built around you.</p></div><div className="login-trust"><span><Icon name="spark" size={15}/> Guided support</span><span><Icon name="shield" size={15}/> Guest friendly</span></div></section>
      <section className="login-card"><span className="login-card__step">WELCOME TO PULSELY <b>01 / 01</b></span><h2>Step into a calmer check-in.</h2><p>Explore the experience instantly. No account or personal details needed.</p><button className="guest-button" onClick={onGuest}><span className="guest-button__icon"><Icon name="spark" size={19}/></span><span><strong>Continue as guest</strong><small>Start exploring Pulsely</small></span><Icon name="arrow" size={19}/></button><div className="login-divider"><span/>YOUR DEMO SESSION<span/></div><div className="guest-benefits"><div><span className="benefit-check"><Icon name="check" size={13}/></span><span><strong>Instant access</strong><small>Jump straight into the health hub</small></span></div><div><span className="benefit-check"><Icon name="check" size={13}/></span><span><strong>Nothing to sign up for</strong><small>Your answers stay in this browser session</small></span></div></div><div className="login-note"><Icon name="info" size={16}/><span>This is a presentation prototype. No account or AI service is connected.</span></div></section></div>
    <footer className="login-footer"><span>© PULSELY · HEALTH, WITH A HUMAN TOUCH</span><span>Demo experience · General information only</span></footer>
  </main>
}

const prompts: { key: AnswerKey; question: string; choices: string[]; icon: IconName }[] = [
  { key: "duration", question: "When did it start, and has it changed since?", choices: ["Just started", "A few hours ago", "Since yesterday", "Several days or more"], icon: "clock" },
  { key: "severity", question: "How is it affecting you right now?", choices: ["Mild — I can do most things", "Moderate — slowing me down", "Severe — hard to manage"], icon: "spark" },
  { key: "redFlags", question: "Any sudden or worrying symptoms alongside it?", choices: ["No, just this symptom", "Some other symptoms", "Yes — sudden or severe changes"], icon: "warning" },
]

function Welcome({ onStart, onTools, onGuide }: { onStart: (mode: string) => void; onTools: () => void; onGuide: () => void }) {
  return <main className="screen welcome-screen">
    <div className="welcome-glow welcome-glow--one"/><div className="welcome-glow welcome-glow--two"/>
    <section className="welcome-content"><Logo/><div className="hero-visual" aria-hidden="true"><div className="hero-orbit hero-orbit--outer"/><div className="hero-orbit hero-orbit--inner"/><div className="hero-heart"><svg viewBox="0 0 64 64"><path d="M32 54S9 41 9 23.5C9 14.9 15.7 9 23.2 9c4.5 0 7.3 2.3 8.8 4.8C33.5 11.3 36.3 9 40.8 9 48.3 9 55 14.9 55 23.5 55 41 32 54 32 54Z"/><path className="hero-heart__pulse" d="M17 31h8l3.5-7 6 15 4-8H47"/></svg></div><span className="hero-dot hero-dot--one"/><span className="hero-dot hero-dot--two"/><span className="hero-dot hero-dot--three"/></div>
      <div className="welcome-copy"><p className="eyebrow">YOUR PERSONAL HEALTH COMPANION</p><h1>How can we help you feel better?</h1><p className="welcome-subtitle">Explore a concern, get practical self-care ideas, or ask the AI guide.</p></div>
    </section>
    <section className="welcome-actions"><div className="health-grid">
      <button className="health-tile health-tile--featured" onClick={() => onStart("symptom")}><span className="health-tile__icon"><Icon name="clinic"/></span><span><strong>Symptom check</strong><small>Guided questions · 2 min</small></span><Icon name="chevron" size={18}/></button>
      <button className="health-tile" onClick={onTools}><span className="health-tile__icon health-tile__icon--blue">✦</span><span><strong>Everyday relief</strong><small>What to try right now</small></span><Icon name="chevron" size={18}/></button>
      <button className="health-tile" onClick={onTools}><span className="health-tile__icon health-tile__icon--gold">＋</span><span><strong>Medicine guide</strong><small>Safer OTC decisions</small></span><Icon name="chevron" size={18}/></button>
      <button className="health-tile" onClick={onTools}><span className="health-tile__icon health-tile__icon--violet">☾</span><span><strong>Mind & sleep</strong><small>Small calming exercises</small></span><Icon name="chevron" size={18}/></button>
    </div><button className="ai-banner" onClick={onGuide}><span className="ai-banner__orb"><Icon name="spark" size={21}/></span><span><strong>Ask Pulsely AI</strong><small>Talk through a health question</small></span><span className="ai-banner__arrow">↗</span></button>
    <div className="privacy-note"><Icon name="shield" size={17}/><span>Demo experience · Not medical advice</span></div><div className="disclaimer"><Icon name="warning" size={18}/><p><strong>Not for emergencies.</strong> If you may be in immediate danger, contact your local emergency service now.</p></div></section>
    <PulselyBuddy onStart={() => onStart("symptom")} onTools={onTools} onGuide={onGuide}/>
  </main>
}

function AppHeader({ onBack, onInfo }: { onBack: () => void; onInfo: () => void }) {
  return <header className="app-header"><button className="icon-button" onClick={onBack} type="button" aria-label="Go back"><Icon name="back"/></button><Logo compact/><button className="icon-button" onClick={onInfo} type="button" aria-label="About this check-in"><Icon name="info"/></button></header>
}

function Chat({ symptom, setSymptom, onFinish, onBack }: { symptom: string; setSymptom: (value: string) => void; onFinish: (value: string) => void; onBack: () => void }) {
  return <main className="screen chat-screen screen--instant"><AppHeader onBack={onBack} onInfo={() => window.alert("Pulsely offers general guidance, not a diagnosis. For urgent concerns, contact a clinician or emergency services.")}/><div className="progress"><span className="progress__fill progress__fill--start"/></div>
    <section className="chat-content"><p className="date-label">YOUR CHECK-IN · ABOUT 2 MIN</p><div className="message-row message-row--ai"><div className="assistant-avatar"><Icon name="spark" size={18}/></div><div className="message message--ai">Hi, I’m Pulsely. Tell me what’s bothering you most. You can keep it simple or add any detail that feels helpful.</div></div>
      <div className="starter-chips"><button type="button" onClick={() => setSymptom("I have a headache")}>Headache</button><button type="button" onClick={() => setSymptom("I have a stomach ache")}>Stomach ache</button><button type="button" onClick={() => setSymptom("I have a sore throat")}>Sore throat</button></div>
      <label className="symptom-label" htmlFor="symptom">What are you feeling?</label><textarea id="symptom" className="symptom-input" value={symptom} onChange={e => setSymptom(e.target.value)} placeholder="For example: a headache that started this morning…" maxLength={500}/><div className="input-meta"><span>Your words help tailor the next questions</span><span>{symptom.length}/500</span></div>
    </section><div className="composer composer--real"><span><Icon name="shield" size={16}/>Private check-in</span><button className="send-button" onClick={() => onFinish(symptom.trim())} disabled={!symptom.trim()} type="button" aria-label="Continue"><Icon name="arrow" size={19}/></button></div>
  </main>
}

function Questions({ index, answers, symptom, onBack, onAnswer, onInfo }: { index: number; answers: Answers; symptom: string; onBack: () => void; onAnswer: (answer: string) => void; onInfo: () => void }) {
  const prompt = prompts[index]
  return <main className="screen chat-screen"><AppHeader onBack={onBack} onInfo={onInfo}/><div className="progress"><span className="progress__fill" style={{ width: `${26 + index * 23}%` }}/></div><section className="chat-content chat-content--question">
    <p className="date-label">QUESTION {index + 1} OF {prompts.length}</p><div className="message-row message-row--user"><div className="message message--user">{symptom}</div></div>
    {index > 0 && <div className="message-row message-row--user"><div className="message message--user">{answers[prompts[index - 1].key]}</div></div>}
    <div className="message-row message-row--ai"><div className="assistant-avatar"><Icon name="spark" size={18}/></div><div className="message message--ai">{prompt.question}</div></div>
    <div className="quick-replies">{prompt.choices.map(choice => <Button key={choice} variant="quick" onClick={() => onAnswer(choice)}><span><Icon name={prompt.icon} size={18}/>{choice}</span><Icon name="chevron" size={18}/></Button>)}</div>
    <p className="skip-note">Choose the closest answer. You can review everything before seeing your summary.</p>
  </section><div className="safe-area"><Icon name="shield" size={15}/><span>Answers are saved only in this session</span></div></main>
}

const toolContent = {
  relief: { title: "Feel a little more comfortable", subtitle: "Gentle first steps you can try while you decide what to do next.", cards: [["Water + a pause", "Sip water and give yourself a few quiet minutes. Notice whether anything changes."], ["Comfortable temperature", "A cool or warm cloth may feel soothing. Choose what feels comfortable and protect your skin."], ["Go gently", "Pause strenuous activity. If symptoms are new, worsening, or worrying, contact a health professional."]] },
  medicine: { title: "Make a safer medicine choice", subtitle: "A quick guide to over-the-counter medicine conversations.", cards: [["Check the active ingredient", "Some products contain the same ingredient. Read every label to avoid accidentally doubling up."], ["Check your personal risks", "Age, pregnancy, allergies, health conditions, and other medicines can change what is safe for you."], ["Ask a pharmacist", "Share your full medicine list and symptoms. Follow the package directions; never exceed the label."], ["For children", "Use age-appropriate products and dosing instructions. Ask a pharmacist or pediatric clinician if unsure."]] },
  mood: { title: "A small reset for right now", subtitle: "Try a gentle pause. Stop if anything feels uncomfortable.", cards: [["Unclench", "Drop your shoulders, loosen your jaw, and let your hands rest."], ["Slow exhale", "Breathe in comfortably, then let the exhale be a little longer. Repeat a few times."], ["Ground in the room", "Name three things you can see, two things you can feel, and one sound you can hear."]] },
  sleep: { title: "Set up a softer landing", subtitle: "Small habits can make winding down feel easier.", cards: [["Dim the room", "Lower bright lights and put your screen somewhere less distracting."], ["Park tomorrow", "Write down one thing to remember so you don’t have to keep rehearsing it."], ["Keep it comfortable", "Aim for a cool, quiet space. If sleep problems persist, talk with a healthcare professional."]] },
}
type ToolTab = keyof typeof toolContent

function HealthTools({ onBack }: { onBack: () => void }) {
  const [tab, setTab] = useState<ToolTab>("relief")
  const [done, setDone] = useState<string[]>([])
  const current = toolContent[tab]
  return <main className="screen tools-screen"><AppHeader onBack={onBack} onInfo={() => window.alert("These are general wellbeing ideas for this demo. They are not a diagnosis or a personalized treatment plan.")}/><div className="tools-heading"><p className="eyebrow">PULSely TOOLKIT</p><h1>Small steps, right now.</h1><p>Choose a guide that fits what you need.</p></div>
    <div className="tool-tabs">{([ ["relief", "Feel better"], ["medicine", "Medicine"], ["mood", "Mind reset"], ["sleep", "Sleep"] ] as [ToolTab,string][]).map(([key,label]) => <button className={tab === key ? "tool-tab is-active" : "tool-tab"} key={key} onClick={() => { setTab(key); setDone([]) }}>{label}</button>)}</div>
    <section className="tool-content"><div className="tool-intro"><span className="tool-intro__orb"><Icon name={tab === "medicine" ? "shield" : "spark"} size={21}/></span><div><h2>{current.title}</h2><p>{current.subtitle}</p></div></div>
      {current.cards.map(([title,body]) => <button key={title} className={`tool-card ${done.includes(title) ? "is-done" : ""}`} onClick={() => setDone(prev => prev.includes(title) ? prev.filter(item => item !== title) : [...prev,title])}><span className="tool-card__check">{done.includes(title) ? <Icon name="check" size={15}/> : <Icon name="chevron" size={16}/>}</span><span><strong>{title}</strong><small>{body}</small></span></button>)}
      <div className="tool-footnote"><Icon name="warning" size={16}/><span>General information only. If you feel seriously unwell or symptoms worsen, seek professional care.</span></div>
    </section>
  </main>
}

function AIGuide({ onBack }: { onBack: () => void }) {
  const [prompt, setPrompt] = useState("")
  const [reply, setReply] = useState("")
  const [thinking, setThinking] = useState(false)
  const ask = (question = prompt) => {
    if (!question.trim() || thinking) return
    setPrompt(question); setReply(""); setThinking(true)
    window.setTimeout(() => {
      setReply("Let’s keep this practical and safe. Start by noticing when it began, what makes it better or worse, and any other changes. For gentle comfort, rest somewhere comfortable and sip water if you can. Before taking any medicine, check the package label and ask a pharmacist if you have health conditions, take other medicines, are pregnant, or are unsure. I can’t diagnose, and urgent or worsening symptoms deserve professional help.")
      setThinking(false)
    }, 1400)
  }
  return <main className="screen ai-screen"><AppHeader onBack={onBack} onInfo={() => window.alert("Pulsely AI is simulated for this presentation. Replies are sample text, not generated medical guidance.")}/><div className="ai-stage"><div className={`ai-orb ${thinking ? "is-thinking" : ""}`}><div className="ai-orb__core"><Icon name="spark" size={34}/></div><i/><i/><i/></div><span className="ai-live"><b/> {thinking ? "CONNECTING THE DOTS" : "PULseLY AI · DEMO MODE"}</span><h1>A health guide that listens.</h1><p>Ask a question, get a calmer starting point, and see useful things to consider.</p></div>
    <div className="ai-suggestions"><span>TRY ASKING</span>{["What can I do while I wait?", "Help me prepare for a doctor visit", "How do I check medicine labels?"].map(q => <button key={q} onClick={() => ask(q)}>{q}<Icon name="arrow" size={15}/></button>)}</div>
    {thinking && <div className="ai-reply ai-reply--loading"><span className="pulse-loader"><i/><i/><i/></span> Building a thoughtful response…</div>}{reply && <div className="ai-reply"><div className="ai-reply__label"><Icon name="spark" size={15}/> SAMPLE AI RESPONSE</div><p>{reply}</p><small>Demo response · Not medical advice</small></div>}
    <div className="ai-composer"><input value={prompt} onChange={e => setPrompt(e.target.value)} onKeyDown={e => { if (e.key === "Enter") ask() }} placeholder="Ask Pulsely anything…"/><button onClick={() => ask()} disabled={!prompt.trim() || thinking} aria-label="Ask Pulsely"><Icon name="arrow" size={19}/></button></div><p className="ai-disclaimer"><Icon name="shield" size={14}/>Simulated AI for presentation · Not a clinician</p>
  </main>
}

function Results({ symptom, answers, onRestart, onReview }: { symptom: string; answers: Answers; onRestart: () => void; onReview: () => void }) {
  const [expanded, setExpanded] = useState(false)
  const urgent = answers.redFlags?.startsWith("Yes") || answers.severity?.startsWith("Severe")
  return <main className="screen result-screen"><header className={`result-header ${urgent ? "result-header--caution" : "result-header--calm"}`}><div className="result-header__top"><Logo compact/><button className="close-button" onClick={onRestart} type="button" aria-label="Start over">×</button></div><div className="urgency-pill"><span className="urgency-pill__dot"/>{urgent ? "Please get prompt medical advice" : "A thoughtful next step"}</div><div className="result-icon"><Icon name={urgent ? "warning" : "clinic"} size={31}/></div><h1>{urgent ? "Please speak with a clinician soon" : "Consider checking in with a clinician"}</h1><p>This guided check-in can’t determine what’s causing symptoms. A qualified healthcare professional can help assess what’s right for you.</p></header>
    <section className="result-body"><div className="time-card"><div className="time-card__icon"><Icon name="spark" size={22}/></div><div><span className="card-label">Your next step</span><strong>{urgent ? "Contact a clinician promptly" : "Arrange medical advice if it persists or worries you"}</strong></div></div>
      <div className="summary"><p className="section-label">YOUR CHECK-IN SUMMARY</p><div className="summary__item"><span className="summary__check"><Icon name="check" size={14}/></span><div><span>Main concern</span><strong>{symptom}</strong></div></div>{prompts.map(p => <div className="summary__item" key={p.key}><span className="summary__check"><Icon name="check" size={14}/></span><div><span>{p.key === "redFlags" ? "Other symptoms" : p.key === "duration" ? "When it started" : "How it feels"}</span><strong>{answers[p.key]}</strong></div></div>)}</div>
      <div className="clinical-note"><Icon name="info" size={19}/><p>If symptoms become severe, change suddenly, or you feel unsafe, seek urgent help. If you’re unsure, call a local health advice line or clinician.</p></div>
      <div className="result-actions"><Button onClick={() => setExpanded(!expanded)}><Icon name="location" size={20}/>{expanded ? "Hide care options" : "Explore care options"}</Button><Button variant="secondary" onClick={onReview}>Review my answers</Button></div>
      {expanded && <div className="care-options"><h3>Ways to find care</h3><p>Contact your usual clinic, a local health advice line, or search your maps app for nearby urgent care. If you may be in immediate danger, call your local emergency number.</p></div>}
      <p className="result-disclaimer"><Icon name="shield" size={15}/>General information only · Not a diagnosis</p>
    </section></main>
}

export default function App() {
  const [screen, setScreen] = useState<"login" | "welcome" | "chat" | "questions" | "result" | "tools" | "guide">("login")
  const [symptom, setSymptom] = useState("")
  const [question, setQuestion] = useState(0)
  const [answers, setAnswers] = useState<Answers>({ duration: "", severity: "", redFlags: "" })
  const startOver = () => { setScreen("login"); setSymptom(""); setQuestion(0); setAnswers({ duration: "", severity: "", redFlags: "" }) }
  const answer = (value: string) => {
    const key = prompts[question].key
    setAnswers(prev => ({ ...prev, [key]: value }))
    if (question < prompts.length - 1) setQuestion(question + 1)
    else setScreen("result")
  }
  const info = () => window.alert("Pulsely is a guided reflection tool, not a medical professional. It does not diagnose or replace clinical care.")
  return <div className="app-shell"><div className={`phone phone--${screen}`} key={screen}>{screen === "login" && <Login onGuest={() => setScreen("welcome")}/ >}{screen === "welcome" && <Dashboard onStart={() => setScreen("chat")} onTools={() => setScreen("tools")} onGuide={() => setScreen("guide")}/ >}{screen === "chat" && <Chat symptom={symptom} setSymptom={setSymptom} onBack={() => setScreen("welcome")} onFinish={value => { setSymptom(value); setQuestion(0); setScreen("questions") }}/ >}{screen === "questions" && <Questions index={question} answers={answers} symptom={symptom} onBack={() => question > 0 ? setQuestion(question - 1) : setScreen("chat")} onAnswer={answer} onInfo={info}/ >}{screen === "result" && <Results symptom={symptom} answers={answers} onRestart={startOver} onReview={() => { setQuestion(0); setScreen("questions") }}/ >}{screen === "tools" && <HealthTools onBack={() => setScreen("welcome")}/ >}{screen === "guide" && <AIGuide onBack={() => setScreen("welcome")}/ >}</div></div>
}
