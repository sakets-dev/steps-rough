import {
  Activity,
  Apple,
  ArrowUpRight,
  Camera,
  ChevronRight,
  Crown,
  Dumbbell,
  Footprints,
  Globe2,
  HeartPulse,
  MapPin,
  MessageCircle,
  Play,
  ShieldCheck,
  Sparkles,
  Timer,
  Trophy,
  Utensils,
  Users,
  Zap,
} from "lucide-react";
import React, { useEffect, useMemo, useState } from "react";

const storeLinks = {
  ios: "",
  android: "",
};

const ranks = ["Bronze", "Silver", "Gold", "Diamond"];

const leaderboardData = {
  city: [
    { name: "You", tag: "Vancouver", score: "18,420", move: "+4" },
    { name: "Player 1", tag: "Burnaby", score: "17,980", move: "+1" },
    { name: "Player 2", tag: "Richmond", score: "16,770", move: "-1" },
    { name: "Player 3", tag: "Surrey", score: "15,860", move: "+8" },
  ],
  gym: [
    { name: "Your Gym", tag: "Local", score: "248k", move: "+2" },
    { name: "Gym 1", tag: "Local", score: "233k", move: "+5" },
    { name: "Gym 2", tag: "Local", score: "217k", move: "0" },
    { name: "Gym 3", tag: "Local", score: "199k", move: "+3" },
  ],
  global: [
    { name: "Your Country", tag: "Global", score: "1.8m", move: "+7" },
    { name: "Country 1", tag: "Global", score: "1.6m", move: "+2" },
    { name: "Country 2", tag: "Global", score: "1.5m", move: "+11" },
    { name: "Country 3", tag: "Global", score: "1.4m", move: "-3" },
  ],
};

const quests = [
  { icon: <Footprints />, title: "Lunch lap", reward: "+120 XP", detail: "Walk 1,800 steps before 2 PM" },
  { icon: <Dumbbell />, title: "Gym raid", reward: "+340 XP", detail: "Finish any 35-minute workout" },
  { icon: <Utensils />, title: "Protein snap", reward: "+80 XP", detail: "Scan one high-protein meal" },
];

const runnerRows = [
  { name: "You", distance: "4.8 km", progress: 88, color: "lime" },
  { name: "Player 1", distance: "4.5 km", progress: 78, color: "cyan" },
  { name: "Player 2", distance: "4.1 km", progress: 66, color: "coral" },
];

const meals = [
  { emoji: "🍣", name: "Salmon bowl", calories: "620", protein: "42g", carbs: "58g", sodium: "High" },
  { emoji: "🥗", name: "Power salad", calories: "410", protein: "28g", carbs: "36g", sodium: "Low" },
  { emoji: "🌯", name: "Chicken wrap", calories: "540", protein: "35g", carbs: "61g", sodium: "Med" },
  { emoji: "🍳", name: "Egg plate", calories: "470", protein: "31g", carbs: "22g", sodium: "Med" },
];

function App() {
  const [board, setBoard] = useState("city");
  const [selectedRank, setSelectedRank] = useState("Gold");
  const [activeQuest, setActiveQuest] = useState(0);
  const [mealIndex, setMealIndex] = useState(0);
  const [toast, setToast] = useState("");

  const activeBoard = useMemo(() => leaderboardData[board], [board]);
  const activeMeal = meals[mealIndex];

  useEffect(() => {
    const mealTimer = window.setInterval(() => {
      setMealIndex((current) => (current + 1) % meals.length);
    }, 2400);

    return () => window.clearInterval(mealTimer);
  }, []);

  const handleDownload = (platform) => {
    const url = storeLinks[platform];

    if (url) {
      window.location.href = url;
      return;
    }

    setToast(`${platform === "ios" ? "App Store" : "Google Play"} launch link is not connected yet.`);
    window.setTimeout(() => setToast(""), 3200);
  };

  const handleInvite = (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const contact = String(form.get("contact") || "").trim();

    if (!contact) {
      setToast("Drop in an email or phone number first.");
      return;
    }

    event.currentTarget.reset();
    setToast("You are on the launch list. Step App will send the download link.");
    window.setTimeout(() => setToast(""), 4200);
  };

  return (
    <div className="app-shell">
      <div className="noise" aria-hidden="true" />

      <header className="nav">
        <a className="brand" href="#home" aria-label="Step App home">
          <span className="brand-glyph"><Zap size={18} /></span>
          <span>Step App</span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#arena">Arena</a>
          <a href="#ai">AI Coach</a>
          <a href="#gyms">Gyms</a>
        </nav>
        <button className="header-download" type="button" onClick={() => handleDownload("ios")}>
          Get app
          <ChevronRight size={17} />
        </button>
      </header>

      <main id="home">
        <section className="hero-section">
          <div className="hero-copy">
            <h1>Outrun yesterday.</h1>
            <p className="hero-tagline">Steps. Squads. Streaks.</p>
            <p className="hero-subline">Fitness as a daily game you can win with your friends.</p>

            <div className="hero-actions" id="download">
              <button className="primary-button" type="button" onClick={() => handleDownload("ios")}>
                <Apple size={20} />
                Download for iPhone
                <ChevronRight size={18} />
              </button>
              <button className="secondary-button" type="button" onClick={() => handleDownload("android")}>
                <Play size={20} />
                Get on Android
              </button>
            </div>

            <form className="launch-form" onSubmit={handleInvite}>
              <label htmlFor="contact">Send me the launch link</label>
              <div>
                <input id="contact" name="contact" placeholder="email or phone" />
                <button type="submit">Join</button>
              </div>
            </form>
          </div>

          <div className="hero-visual" aria-label="Step App interface preview">
            <div className="glass-phone">
              <div className="phone-bar">
                <strong>{selectedRank} II</strong>
              </div>
              <div className="step-orbit">
                <div className="goal-badge">10K goal</div>
                <div>
                  <span>18,420</span>
                  <small>steps today</small>
                </div>
              </div>
              <div className="over-goal">+84% over 10K goal</div>
              <div className="rank-row">
                {ranks.map((rank) => (
                  <button
                    key={rank}
                    className={rank === selectedRank ? "active" : ""}
                    type="button"
                    onClick={() => setSelectedRank(rank)}
                  >
                    {rank}
                  </button>
                ))}
              </div>
              <div className="mini-feed">
                <span><MapPin size={14} /> Vancouver 5K</span>
                <strong>2,184 people moving</strong>
              </div>
              <div className="phone-achievement">
                <Trophy size={17} />
                <span>New personal best</span>
                <strong>+480 XP</strong>
              </div>
            </div>
          </div>
        </section>

        <section className="fun-zone" aria-labelledby="fun-title">
          <div className="section-title">
            <span><Sparkles size={18} /> Habit engine</span>
            <h2 id="fun-title">Tiny missions that make you want to move.</h2>
          </div>

          <div className="fun-grid">
            <div className="quest-deck">
              {quests.map((quest, index) => (
                <button
                  className={`quest-card ${activeQuest === index ? "active" : ""}`}
                  key={quest.title}
                  type="button"
                  onClick={() => setActiveQuest(index)}
                >
                  <span>{quest.icon}</span>
                  <div>
                    <strong>{quest.title}</strong>
                    <small>{quest.detail}</small>
                  </div>
                  <em>{quest.reward}</em>
                </button>
              ))}
            </div>

            <div className="race-panel">
              <div className="race-header">
                <span><Timer size={18} /> Live city sprint</span>
                <strong>18 min left</strong>
              </div>
              <div className="race-lanes">
                {runnerRows.map((runner) => (
                  <div className="race-lane" key={runner.name}>
                    <div className="lane-meta">
                      <span>{runner.name}</span>
                      <small>{runner.distance}</small>
                    </div>
                    <div className="track">
                      <span className={`runner ${runner.color}`} style={{ "--progress": `${runner.progress}%` }}>
                        <Footprints size={16} />
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="energy-card">
              <HeartPulse size={28} />
              <strong>Workout mood</strong>
              <div className="equalizer" aria-hidden="true">
                {Array.from({ length: 18 }).map((_, index) => (
                  <span key={index} style={{ "--i": index }} />
                ))}
              </div>
              <p>Your crew is active right now. Join the push and steal a top-10 spot before midnight.</p>
            </div>
          </div>
        </section>

        <section className="arena" id="arena">
          <div className="section-title">
            <span><Trophy size={18} /> Competitive core</span>
            <h2>One app. Multiple arenas.</h2>
          </div>

          <div className="arena-grid">
            <div className="leaderboard-panel">
              <div className="panel-header">
                <div>
                  <small>Live leaderboard</small>
                  <h3>{board} ranking</h3>
                </div>
                <div className="segmented">
                  {Object.keys(leaderboardData).map((type) => (
                    <button
                      key={type}
                      type="button"
                      className={board === type ? "active" : ""}
                      onClick={() => setBoard(type)}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div className="leader-list">
                {activeBoard.map((person, index) => (
                  <div className="leader" key={person.name}>
                    <span className="place">{String(index + 1).padStart(2, "0")}</span>
                    <div>
                      <strong>{person.name}</strong>
                      <small>{person.tag}</small>
                    </div>
                    <em>{person.score}</em>
                    <span className={person.move.startsWith("-") ? "down" : "up"}>{person.move}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mode-grid">
              <Feature icon={<Activity />} title="Activity engine" text="Steps, workouts, calories, distance, active minutes, streaks, badges, milestones." />
              <Feature icon={<Users />} title="Social graph" text="Friends, squads, gym communities, city rankings, global events, and team battles." />
              <Feature icon={<Crown />} title="Seasonal ranks" text="Bronze to Diamond divisions with monthly tournaments and consistency scoring." />
              <Feature icon={<MessageCircle />} title="Global chat" text="A live community layer for motivation, local events, squads, and challenge hype." />
            </div>
          </div>
        </section>

        <section className="ai-section" id="ai">
          <div className="scanner">
            <div className="scanner-frame">
              <div className="scan-line" />
              <Camera size={30} />
              <strong className="food-orbit" key={activeMeal.name}>{activeMeal.emoji}</strong>
              <span className="meal-name" key={`${activeMeal.name}-label`}>{activeMeal.name}</span>
            </div>
            <div className="macro-grid">
              <Macro label="Calories" value={activeMeal.calories} accent="lime" />
              <Macro label="Protein" value={activeMeal.protein} accent="cyan" />
              <Macro label="Carbs" value={activeMeal.carbs} accent="coral" />
              <Macro label="Sodium" value={activeMeal.sodium} accent="warn" />
            </div>
          </div>
          <div className="ai-copy">
            <span className="section-kicker"><Sparkles size={18} /> AI nutrition</span>
            <h2>Food photos become coaching moments.</h2>
            <p>
              Users snap a meal and Step App estimates calories, macros, sodium, sugar, and
              goal fit. Weekly reports become simple: what helped, what missed, what to eat next.
            </p>
            <div className="insight-card">
              <ShieldCheck size={22} />
              <div>
                <strong>Today’s insight</strong>
                <span>You are under your protein goal by 38g. Add a lean meal before 8 PM.</span>
              </div>
            </div>
          </div>
        </section>

        <section className="gym-section" id="gyms">
          <div className="section-title">
            <span><Dumbbell size={18} /> Gym partner layer</span>
            <h2>Give gyms a reason members come back tomorrow.</h2>
          </div>
          <div className="gym-grid">
            <GymCard title="Gym vs gym battles" metric="248k team XP" copy="Turn local fitness into a rivalry that members can follow every day." />
            <GymCard title="Event hubs" metric="03:18:44 left" copy="Run marathons, city walks, charity events, and seasonal tournaments." />
            <GymCard title="Retention loops" metric="71% streak week" copy="Ranks, squads, streaks, and visible progress create repeated check-ins." />
          </div>
        </section>

        <section className="final-download">
          <div>
            <span className="section-kicker"><Globe2 size={18} /> Social network for fitness communities</span>
            <h2>Download the app that makes movement visible.</h2>
          </div>
          <button className="primary-button huge" type="button" onClick={() => handleDownload("ios")}>
            Get Step App
            <ArrowUpRight size={22} />
          </button>
        </section>
      </main>

      <footer>
        <span>Step App</span>
        <span>Rankings. Streaks. Gyms. Events. AI coaching.</span>
      </footer>

      {toast && <div className="toast" role="status">{toast}</div>}
    </div>
  );
}

function Feature({ icon, title, text }) {
  return (
    <article className="feature">
      <span>{icon}</span>
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  );
}

function Macro({ label, value, accent }) {
  const parsed = parseMetric(value);
  const [displayNumber, setDisplayNumber] = useState(parsed.number ?? 0);

  useEffect(() => {
    if (parsed.number === null) {
      return undefined;
    }

    const start = displayNumber;
    const end = parsed.number;
    const duration = 720;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayNumber(start + (end - start) * eased);

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [parsed.number]);

  const shownValue =
    parsed.number === null ? value : `${Math.round(displayNumber)}${parsed.suffix}`;

  return (
    <div className={`macro ${accent}`}>
      <small>{label}</small>
      <strong key={parsed.number === null ? value : undefined}>{shownValue}</strong>
    </div>
  );
}

function parseMetric(value) {
  const match = String(value).match(/^(\d+(?:\.\d+)?)(.*)$/);

  if (!match) {
    return { number: null, suffix: "" };
  }

  return { number: Number(match[1]), suffix: match[2] };
}

function GymCard({ title, metric, copy }) {
  return (
    <article className="gym-card">
      <small>{metric}</small>
      <h3>{title}</h3>
      <p>{copy}</p>
    </article>
  );
}

export default App;
