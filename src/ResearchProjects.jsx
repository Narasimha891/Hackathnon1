import React, { useEffect, useState } from "react";

const ResearchProjects = ({
  onHomeClick,
  onLogout,
  onNewResearchClick,
  onSettingsClick,
  userName,
  userUniversity
}) => {
  const [projects, setProjects] = useState([]);
  const [query, setQuery] = useState("");

  // Load projects
  useEffect(() => {
    const existing = JSON.parse(localStorage.getItem("projects") || "[]");

    if (existing.length === 0) {
      const sampleProjects = [
        {
          id: 1,
          title: "AI-Based Research Assistant",
          type: "Machine Learning",
          start: "2025-01-10",
          end: "2025-12-20",
          description:
            "Building an AI assistant that summarizes academic papers and generates insights.",
          status: "in progress",
          issues: 2,
        },
        {
          id: 2,
          title: "Climate Change Impact Study",
          type: "Environmental Science",
          start: "2023-01-01",
          end: "2024-06-30",
          description:
            "Analyzing temperature and rainfall data to identify long-term environmental patterns.",
          status: "completed",
          issues: 0,
        },
        {
          id: 3,
          title: "Blockchain-Enabled Record System",
          type: "FinTech",
          start: "2024-03-15",
          end: "2025-03-15",
          description:
            "Developing a decentralized academic record-keeping system using blockchain.",
          status: "in review",
          issues: 1,
        },
      ];

      localStorage.setItem("projects", JSON.stringify(sampleProjects));
      setProjects(sampleProjects);
    } else {
      setProjects(existing);
    }
  }, []);

  const handleDelete = (id) => {
    const updated = projects.filter((p) => p.id !== id);
    setProjects(updated);
    localStorage.setItem("projects", JSON.stringify(updated));
  };

  const handleEdit = (id) => {
    const p = projects.find((x) => x.id === id);
    if (!p) return;
    const newTitle = prompt("Edit title:", p.title || "");
    if (newTitle === null) return;
    const newDesc = prompt("Edit description:", p.description || "");
    const updated = projects.map((x) =>
      x.id === id ? { ...x, title: newTitle, description: newDesc } : x
    );
    setProjects(updated);
    localStorage.setItem("projects", JSON.stringify(updated));
  };

  const filtered = projects.filter((p) =>
    (p.title || "").toLowerCase().includes(query.toLowerCase())
  );

  const handleProfileClick = () => {
    if (onSettingsClick) onSettingsClick();
  };
  const handleProfileKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleProfileClick();
    }
  };

  return (
    <div style={styles.page}>
      {/* UPDATED NAVBAR */}
      <header style={styles.header}>
        <div style={styles.left}>
          <span role="img" aria-label="bolt" style={styles.logoIcon}>⚡</span>
          <div style={styles.brand}>
            <div style={styles.brandTitle}>synergy dashboard</div>
          </div>
        </div>

        <div style={styles.right}>
          <div
            style={styles.profile}
            onClick={handleProfileClick}
            onKeyDown={handleProfileKeyDown}
            role="button"
            tabIndex={0}
          >
            <div style={styles.avatar}>
              {typeof userName === "string" && userName.length > 0
                ? userName.charAt(0).toUpperCase()
                : "U"}
            </div>

            <div style={styles.profileText}>
              <div style={styles.profileName}>
                {typeof userName === "string" ? userName : "User"}
              </div>
              <div style={styles.profileSubtitle}>
                {userUniversity || "KL University"}
              </div>
            </div>
          </div>

          <div style={styles.actionPills}>
            <button onClick={onHomeClick} style={{ ...styles.pill, ...styles.homePill }}>home</button>
            <button onClick={onLogout} style={{ ...styles.pill, ...styles.logoutPill }}>logout</button>
          </div>
        </div>
      </header>

      {/* Main */}
      <main style={styles.mainContent}>
        <div style={styles.topSection}>
          <h1 style={styles.pageTitle}>research / projects</h1>
          <div style={styles.searchBar}>
            <input
              type="text"
              placeholder="search projects..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              style={styles.searchInput}
            />
            <button onClick={onNewResearchClick} style={styles.newResearchButton}>
              ➕ New Research
            </button>
          </div>
        </div>

        <div style={styles.projectsGrid}>
          {filtered.length === 0 ? (
            <p style={{ color: "#777" }}>
              No projects yet. Click "New Research" to add one.
            </p>
          ) : (
            filtered.map((p) => (
              <div key={p.id} style={styles.projectCard}>
                <div style={styles.cardHeader}>
                  <h3 style={styles.cardTitle}>{p.title}</h3>
                  <span
                    style={{
                      ...styles.statusTag,
                      backgroundColor:
                        p.status === "completed"
                          ? "#d4edda"
                          : p.status === "in review"
                          ? "#fff3cd"
                          : "#e9ecef",
                      color:
                        p.status === "completed"
                          ? "#155724"
                          : p.status === "in review"
                          ? "#856404"
                          : "#333",
                    }}
                  >
                    {p.status}
                  </span>
                </div>

                <p style={styles.cardDescription}>{p.description}</p>

                <div style={styles.cardFooter}>
                  <span style={styles.deadline}>🗓 {p.end}</span>
                  <span style={styles.issues}>issues: {p.issues}</span>
                </div>

                <div style={{ display: "flex", gap: 10, marginTop: 15 }}>
                  <button onClick={() => handleEdit(p.id)} style={styles.editButton}>
                    ✏️ Edit
                  </button>
                  <button onClick={() => handleDelete(p.id)} style={styles.deleteButton}>
                    ❌ Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  );
};

export default ResearchProjects;


/* ================== STYLES (UNCHANGED) ================== */
const styles = {
  page: {
    fontFamily: "Inter, Arial, sans-serif",
    backgroundColor: "#f4f6f9",
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
  },

  header: {
    backgroundColor: "#fff",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px 28px",
    boxShadow: "0 1px 0 rgba(0,0,0,0.06)",
    gap: 20,
    position: "sticky",
    top: 0,
    zIndex: 50,
  },
  left: { display: "flex", alignItems: "center", gap: 14 },
  logoIcon: { fontSize: 20, lineHeight: 1 },
  brand: { display: "flex", flexDirection: "column" },
  brandTitle: { fontWeight: 700, fontSize: 18 },

  right: { display: "flex", alignItems: "center", gap: 18, marginLeft: "auto" },

  profile: { display: "flex", alignItems: "center", gap: 12, cursor: "pointer" },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: "50%",
    background: "#ffcf9a",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 700,
    color: "#4b2e05",
  },
  profileText: { display: "flex", flexDirection: "column", lineHeight: 1 },
  profileName: { fontWeight: 700, fontSize: 14 },
  profileSubtitle: { fontSize: 12, color: "#6c6f76" },

  actionPills: { display: "flex", gap: 10, alignItems: "center" },
  pill: {
    padding: "8px 14px",
    borderRadius: 8,
    border: "none",
    cursor: "pointer",
    fontWeight: 600,
  },
  homePill: { background: "#6c757d", color: "#fff" },
  logoutPill: { background: "#e74c3c", color: "#fff" },

  mainContent: { padding: "30px" },
  topSection: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
  },
  pageTitle: { fontSize: "1.8em", color: "#333" },

  searchBar: { display: "flex", gap: "10px" },
  searchInput: {
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    width: "250px",
  },
  newResearchButton: {
    backgroundColor: "#007bff",
    color: "#fff",
    border: "none",
    padding: "10px 15px",
    borderRadius: "6px",
    cursor: "pointer",
  },

  projectsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
    gap: "20px",
  },
  projectCard: {
    backgroundColor: "#fff",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
  },
  cardHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  cardTitle: { margin: 0, color: "#007bff", fontSize: "1.2em" },
  cardDescription: { color: "#555", marginTop: "10px" },

  cardFooter: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "15px",
    fontSize: "0.9em",
    color: "#666",
  },

  editButton: {
    backgroundColor: "#ffc107",
    border: "none",
    padding: "8px 12px",
    borderRadius: "6px",
    cursor: "pointer",
  },
  deleteButton: {
    backgroundColor: "#dc3545",
    color: "#fff",
    border: "none",
    padding: "8px 12px",
    borderRadius: "6px",
    cursor: "pointer",
  },
};
