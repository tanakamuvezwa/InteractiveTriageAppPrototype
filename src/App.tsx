import { useEffect, useState } from "react"

type Screen = "welcome" | "typing" | "processing" | "question" | "result"
type IconName = "arrow" | "back" | "check" | "chevron" | "clock" | "clinic" | "info" | "location" | "shield" | "spark" | "warning"

const symptom = "I have a severe headache"

function Icon({ name, size = 20 }: { name: IconName size?: number }) {
  const paths: Record<IconName, React.ReactNode> = {
    arrow: (
      <>
        <path d="M5 12h14" />
        <path d="m13 6 6 6-6 6" />
      </>
    ),
    back: (
      <>
        <path d="m15 18-6-6 6-6" />
        <path d="M9 12h10" />
      </>
    ),
    check: <path d="m5 12 4 4L19 7" />,
    chevron: <path d="m9 18 6-6-6-6" />,
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    clinic: (
      <>
        <path d="M4 21V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v16" />
        <path d="M2 21h20M9 7h6M12 4v6M8 21v-5h8v5" />
      </>
    ),
    info: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 11v5M12 8h.01" />
      </>
    ),
    location: (
      <>
        <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    shield: (
      <>
        <path d="M12 22s8-3.5 8-10V5l-8-3-8 3v7c0 6.5 8 10 8 10Z" />
        <path d="m9 12 2 2 4-5" />
      </>
    ),
    spark: (
      <>
        <path d="m12 3 1.2 3.8L17 8l-3.8 1.2L12 13l-1.2-3.8L7 8l3.8-1.2L12 3Z" />
        <path d="m18 14 .8 2.2L21 17l-2.2.8L18 20l-.8-2.2L15 17l2.2-.8L18 14Z" />
      </>
    ),
    warning: (
      <>
        <path d="M10.3 3.7 2.7 17a2 2 0 0 0 1.7 3h15.2a2 2 0 0 0 1.7-3L13.7 3.7a2 2 0 0 0-3.4 0Z" />
        <path d="M12 9v4M12 17h.01" />
      </>
    ),
  }

  return (
    <svg
      aria-hidden="true"
      className="icon"
      height={size}
      viewBox="0 0 24 24"
      width={size}
    >
      {paths[name]}
    </svg>
  )
}

function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`logo ${compact ? "logo--compact" : ""}`}>
      <span className="logo__mark" aria-hidden="true">
        <span />
        <span />
        <span />
      </span>
      <span>Pulsely</span>
    </div>
  )
}

function Button({
  children,
  className = "",
  onClick,
  variant = "primary",
}: {
  children: React.ReactNode
  className?: string
  onClick: () => void
  variant?: "primary" | "secondary" | "quick"
}) {
  return (
    <button
      className={`button button--${variant} ${className}`}
      onClick={onClick}
      type="button"
    >
      {children}
    </button>
  )
}

function AssistantAvatar() {
  return (
    <div className="assistant-avatar">
      <Icon name="spark" size={18} />
    </div>
  )
}

function AppHeader({ onBack }: { onBack: () => void }) {
  return (
    <header className="app-header">
      <button
        className="icon-button"
        onClick={onBack}
        type="button"
        aria-label="Go back"
      >
        <Icon name="back" />
      </button>
      <Logo compact />
      <button
        className="icon-button"
        type="button"
        aria-label="Assessment information"
      >
        <Icon name="info" />
      </button>
    </header>
  )
}

function AiMessage({ children }: { children: React.ReactNode }) {
  return (
    <div className="message-row message-row--ai">
      <AssistantAvatar />
      <div className="message message--ai">{children}</div>
    </div>
  )
}

function UserMessage() {
  return (
    <div className="message-row message-row--user">
      <div className="message message--user">{symptom}</div>
      <div className="sent-check" aria-label="Sent">
        <Icon name="check" size={12} />
      </div>
    </div>
  )
}

function LoadingMessage() {
  return (
    <div className="message-row message-row--ai message-row--loading">
      <AssistantAvatar />
      <div
        className="message message--ai typing-dots"
        aria-label="Pulsely is analyzing"
      >
        <span />
        <span />
        <span />
      </div>
    </div>
  )
}

function ChatIntro() {
  return (
    <>
      <p className="date-label">Today, 9:41 AM</p>
      <AiMessage>Hello. I’m Pulsely. What brings you here today?</AiMessage>
    </>
  )
}

function Keyboard({ onSubmit }: { onSubmit: () => void }) {
  const rows = [
    ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
    ["A", "S", "D", "F", "G", "H", "J", "K", "L"],
    ["⇧", "Z", "X", "C", "V", "B", "N", "M", "⌫"],
  ]

  return (
    <div className="keyboard" onClick={onSubmit} role="presentation">
      {rows.map((row, rowIndex) => (
        <div className="keyboard__row" key={rowIndex}>
          {row.map((key) => (
            <span
              className={
                key === "⇧" || key === "⌫" ? "key key--utility" : "key"
              }
              key={key}
            >
              {key}
            </span>
          ))}
        </div>
      ))}
      <div className="keyboard__row keyboard__row--bottom">
        <span className="key key--utility">123</span>
        <span className="key key--space">space</span>
        <span className="key key--return">send</span>
      </div>
      <div className="home-indicator" />
    </div>
  )
}

function WelcomeScreen({ onStart }: { onStart: () => void }) {
  return (
    <main className="screen welcome-screen">
      <div className="welcome-glow welcome-glow--one" />
      <div className="welcome-glow welcome-glow--two" />
      <section className="welcome-content">
        <Logo />
        <div className="hero-visual" aria-hidden="true">
          <div className="hero-orbit hero-orbit--outer" />
          <div className="hero-orbit hero-orbit--inner" />
          <div className="hero-heart">
            <svg viewBox="0 0 64 64">
              <path d="M32 54S9 41 9 23.5C9 14.9 15.7 9 23.2 9c4.5 0 7.3 2.3 8.8 4.8C33.5 11.3 36.3 9 40.8 9 48.3 9 55 14.9 55 23.5 55 41 32 54 32 54Z" />
              <path
                className="hero-heart__pulse"
                d="M17 31h8l3.5-7 6 15 4-8H47"
              />
            </svg>
          </div>
          <span className="hero-dot hero-dot--one" />
          <span className="hero-dot hero-dot--two" />
          <span className="hero-dot hero-dot--three" />
        </div>
        <div className="welcome-copy">
          <p className="eyebrow">Your health, understood</p>
          <h1>Let’s check in on how you’re feeling.</h1>
          <p className="welcome-subtitle">
            Answer a few guided questions and get clear next steps in just a few
            minutes.
          </p>
        </div>
      </section>
      <section className="welcome-actions">
        <Button onClick={onStart}>
          Start Symptom Check
          <span className="button__icon">
            <Icon name="arrow" />
          </span>
        </Button>
        <div className="privacy-note">
          <Icon name="shield" size={17} />
          <span>Private and secure</span>
        </div>
        <div className="disclaimer">
          <Icon name="warning" size={18} />
          <p>
            <strong>Not for emergencies.</strong> If you’re in immediate danger,
            call emergency services. Always consult a doctor.
          </p>
        </div>
      </section>
    </main>
  )
}

function TypingScreen({
  onBack,
  onSubmit,
}: {
  onBack: () => void
  onSubmit: () => void
}) {
  return (
    <main className="screen chat-screen screen--instant">
      <AppHeader onBack={onBack} />
      <div className="progress">
        <span className="progress__fill progress__fill--start" />
      </div>
      <section className="chat-content">
        <ChatIntro />
      </section>
      <div className="composer composer--focused" onClick={onSubmit}>
        <div
          className="composer__input"
          role="textbox"
          aria-label="Describe your symptom"
        >
          <span className="composer__text">I have a severe headache</span>
          <span className="cursor" />
        </div>
        <button
          className="send-button"
          onClick={onSubmit}
          type="button"
          aria-label="Send symptom"
        >
          <Icon name="arrow" size={19} />
        </button>
      </div>
      <Keyboard onSubmit={onSubmit} />
    </main>
  )
}

function ProcessingScreen({ onBack }: { onBack: () => void }) {
  return (
    <main className="screen chat-screen">
      <AppHeader onBack={onBack} />
      <div className="progress">
        <span className="progress__fill progress__fill--middle" />
      </div>
      <section className="chat-content">
        <ChatIntro />
        <UserMessage />
        <LoadingMessage />
      </section>
      <div className="safe-area">
        <Icon name="shield" size={15} />
        <span>Your answers are private and encrypted</span>
      </div>
    </main>
  )
}

function QuestionScreen({
  onBack,
  onAnswer,
}: {
  onBack: () => void
  onAnswer: (duration: string) => void
}) {
  return (
    <main className="screen chat-screen">
      <AppHeader onBack={onBack} />
      <div className="progress">
        <span className="progress__fill progress__fill--question" />
      </div>
      <section className="chat-content chat-content--question">
        <ChatIntro />
        <UserMessage />
        <LoadingMessage />
        <AiMessage>
          I see. How long have you had this headache? A few hours, or longer?
        </AiMessage>
        <div className="quick-replies">
          <Button variant="quick" onClick={() => onAnswer("A few hours")}>
            <span>
              <Icon name="clock" size={18} />A few hours
            </span>
            <Icon name="chevron" size={18} />
          </Button>
          <Button variant="quick" onClick={() => onAnswer("A day or longer")}>
            <span>
              <Icon name="clock" size={18} />A day or longer
            </span>
            <Icon name="chevron" size={18} />
          </Button>
        </div>
      </section>
      <div className="safe-area">
        <Icon name="shield" size={15} />
        <span>Your answers are private and encrypted</span>
      </div>
    </main>
  )
}

function ResultScreen({
  duration,
  onRestart,
  onReview,
}: {
  duration: string
  onRestart: () => void
  onReview: () => void
}) {
  const [showClinic, setShowClinic] = useState(false)

  return (
    <main className="screen result-screen">
      <header className="result-header">
        <div className="result-header__top">
          <Logo compact />
          <button
            className="close-button"
            onClick={onRestart}
            type="button"
            aria-label="Close result"
          >
            ×
          </button>
        </div>
        <div className="urgency-pill">
          <span className="urgency-pill__dot" />
          Triage Level 2 · Urgent
        </div>
        <div className="result-icon">
          <Icon name="clinic" size={31} />
        </div>
        <h1>Urgent Care Recommended</h1>
        <p>
          Based on your answers, you should speak with a healthcare professional
          today.
        </p>
      </header>

      <section className="result-body">
        <div className="time-card">
          <div className="time-card__icon">
            <Icon name="clock" size={22} />
          </div>
          <div>
            <span className="card-label">Recommended timeframe</span>
            <strong>Within the next few hours</strong>
          </div>
        </div>

        <div className="summary">
          <p className="section-label">Assessment summary</p>
          <div className="summary__item">
            <span className="summary__check">
              <Icon name="check" size={14} />
            </span>
            <div>
              <span>Primary symptom</span>
              <strong>Severe headache</strong>
            </div>
          </div>
          <div className="summary__item">
            <span className="summary__check">
              <Icon name="check" size={14} />
            </span>
            <div>
              <span>Duration</span>
              <strong>{duration}</strong>
            </div>
          </div>
        </div>

        <div className="clinical-note">
          <Icon name="info" size={19} />
          <p>
            An immediate consultation is advised. If your symptoms suddenly
            worsen, call emergency services right away.
          </p>
        </div>

        <div className="result-actions">
          <Button onClick={() => setShowClinic(true)}>
            <Icon name="location" size={20} />
            Find Nearest Clinic
          </Button>
          <Button variant="secondary" onClick={onReview}>
            Review Answers
          </Button>
        </div>
        <p className="result-disclaimer">
          <Icon name="shield" size={15} />
          This is an AI assessment, not a diagnosis.
        </p>
      </section>

      {showClinic && (
        <div className="sheet-backdrop" onClick={() => setShowClinic(false)}>
          <section
            className="clinic-sheet"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="sheet-handle" />
            <div className="clinic-sheet__icon">
              <Icon name="location" size={23} />
            </div>
            <h2>Location access needed</h2>
            <p>
              Allow location access to find urgent care clinics closest to you.
            </p>
            <Button onClick={() => setShowClinic(false)}>Allow Location</Button>
            <Button variant="secondary" onClick={() => setShowClinic(false)}>
              Not Now
            </Button>
          </section>
        </div>
      )}
    </main>
  )
}

export default function App() {
  const [screen, setScreen] = useState<Screen>("welcome")
  const [duration, setDuration] = useState("A day or longer")

  useEffect(() => {
    if (screen !== "processing") return
    const timer = window.setTimeout(() => setScreen("question"), 2000)
    return () => window.clearTimeout(timer)
  }, [screen])

  const answerQuestion = (answer: string) => {
    setDuration(answer)
    setScreen("result")
  }

  return (
    <div className="app-shell">
      <div className={`phone phone--${screen}`} key={screen}>
        {screen === "welcome" && (
          <WelcomeScreen onStart={() => setScreen("typing")} />
        )}
        {screen === "typing" && (
          <TypingScreen
            onBack={() => setScreen("welcome")}
            onSubmit={() => setScreen("processing")}
          />
        )}
        {screen === "processing" && (
          <ProcessingScreen onBack={() => setScreen("typing")} />
        )}
        {screen === "question" && (
          <QuestionScreen
            onBack={() => setScreen("typing")}
            onAnswer={answerQuestion}
          />
        )}
        {screen === "result" && (
          <ResultScreen
            duration={duration}
            onRestart={() => setScreen("welcome")}
            onReview={() => setScreen("question")}
          />
        )}
      </div>
    </div>
  )
}
