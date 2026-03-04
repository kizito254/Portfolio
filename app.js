const { useMemo, useState } = React;

const projects = [
  {
    title: "TaskFlow Pro",
    category: "Web App",
    tech: ["React", "Node.js", "MongoDB"],
    summary:
      "A productivity dashboard with kanban boards, reminders, and real-time collaboration.",
    impact: "Improved team velocity by 32% in a pilot startup program.",
  },
  {
    title: "ShopSmart Insights",
    category: "Data",
    tech: ["Python", "FastAPI", "PostgreSQL"],
    summary:
      "Analytics tool that tracks sales performance and predicts inventory needs.",
    impact: "Reduced stockouts by 18% for small ecommerce merchants.",
  },
  {
    title: "FitTrack Mobile",
    category: "Mobile",
    tech: ["React Native", "Firebase", "TypeScript"],
    summary:
      "Fitness companion app with personalized workouts and weekly progress charts.",
    impact: "Reached 10K+ downloads in 4 months.",
  },
  {
    title: "Portfolio CMS",
    category: "Web App",
    tech: ["Vue", "Supabase", "Tailwind"],
    summary:
      "A lightweight CMS for creators to update portfolio content without coding.",
    impact: "Cut website update time from hours to minutes.",
  },
  {
    title: "PulseBank API",
    category: "Backend",
    tech: ["Java", "Spring Boot", "Redis"],
    summary:
      "Secure fintech API platform supporting account sync, fraud checks, and webhook events.",
    impact: "Handled 1M+ monthly transactions with 99.95% uptime.",
  },
  {
    title: "VisionInspect",
    category: "AI",
    tech: ["Python", "PyTorch", "OpenCV"],
    summary:
      "Computer vision system for defect detection in manufacturing lines.",
    impact: "Lowered manual QA effort by 40%.",
  },
  {
    title: "CityRide",
    category: "Mobile",
    tech: ["Flutter", "Dart", "Google Maps API"],
    summary:
      "Ride-booking mobile app with live trip tracking and in-app payments.",
    impact: "Onboarded 25K riders in its first launch region.",
  },
  {
    title: "DevOps Control Center",
    category: "Cloud",
    tech: ["Go", "Docker", "Kubernetes"],
    summary:
      "Operations dashboard for monitoring deployment health, logs, and incident response.",
    impact: "Reduced mean time to recovery by 27%.",
  },
];

const programmingLanguages = [
  "JavaScript",
  "TypeScript",
  "Python",
  "Java",
  "C#",
  "C++",
  "Go",
  "Rust",
  "PHP",
  "Ruby",
  "Kotlin",
  "Swift",
  "Dart",
  "SQL",
];

function App() {
  const [filter, setFilter] = useState("All");
  const [darkMode, setDarkMode] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  const categories = useMemo(() => {
    const unique = new Set(projects.map((project) => project.category));
    return ["All", ...unique];
  }, []);

  const filteredProjects = useMemo(() => {
    if (filter === "All") return projects;
    return projects.filter((project) => project.category === filter);
  }, [filter]);

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <header className="hero">
        <nav>
          <h1>Kizito's Portfolio</h1>
          <button onClick={() => setDarkMode((prev) => !prev)} className="toggle-btn">
            {darkMode ? "☀️ Light" : "🌙 Dark"}
          </button>
        </nav>
        <p>
          I build performant digital products with thoughtful UI/UX, scalable architecture,
          and measurable business outcomes.
        </p>
        <div className="skills">
          {[
            "React",
            "Next.js",
            "Vue.js",
            "Node.js",
            "Express",
            "Spring Boot",
            "FastAPI",
            "Django",
            "GraphQL",
            "Docker",
            "Kubernetes",
            "AWS",
          ].map((skill) => (
            <span key={skill}>{skill}</span>
          ))}
        </div>
      </header>

      <main>
        <section className="projects-section">
          <div className="section-heading">
            <h2>Featured Apps & Projects</h2>
            <p>Filter by category and click a card for project highlights and outcomes.</p>
          </div>

          <div className="filters" role="tablist" aria-label="Project filters">
            {categories.map((category) => (
              <button
                key={category}
                className={category === filter ? "active" : ""}
                onClick={() => setFilter(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="project-grid">
            {filteredProjects.map((project) => (
              <article
                key={project.title}
                className="project-card"
                onClick={() => setSelectedProject(project)}
              >
                <h3>{project.title}</h3>
                <p className="category">{project.category}</p>
                <p>{project.summary}</p>
                <div className="tech-stack">
                  {project.tech.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="languages-section">
          <div className="section-heading">
            <h2>Programming Languages</h2>
            <p>
              Comfortable across frontend, backend, mobile, and systems development
              environments.
            </p>
          </div>
          <div className="languages-grid">
            {programmingLanguages.map((language) => (
              <span key={language}>{language}</span>
            ))}
          </div>
        </section>
      </main>

      {selectedProject && (
        <div className="modal-backdrop" onClick={() => setSelectedProject(null)}>
          <div className="modal" onClick={(event) => event.stopPropagation()}>
            <h3>{selectedProject.title}</h3>
            <p>{selectedProject.summary}</p>
            <p>
              <strong>Outcome:</strong> {selectedProject.impact}
            </p>
            <button onClick={() => setSelectedProject(null)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
