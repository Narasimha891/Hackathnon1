import React, { useState } from "react";

const Performance = ({ onHomeClick, onLogout, onSettingsClick, userName, userUniversity }) => {
  const [stats, setStats] = useState({
    completedTasks: 12,
    activeProjects: 3,
    goalsAchieved: 4,
  });

  const [newGoal, setNewGoal] = useState("");
  const [goals, setGoals] = useState([]);
  const [progress, setProgress] = useState(60);

  const handleAddGoal = () => {
    if (!newGoal.trim()) {
      alert("Please enter a goal before adding!");
      return;
    }
    setGoals([...goals, newGoal]);
    setStats({ ...stats, goalsAchieved: stats.goalsAchieved + 1 });
    setNewGoal("");
  };

  const handleProgressChange = (e) => {
    setProgress(e.target.value);
  };

  const handleProfileClick = () => onSettingsClick && onSettingsClick();
  const handleProfileKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleProfileClick();
    }
  };

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <div style={styles.left}>
          <span role="img" aria-label="performance" style={styles.logoIcon}>
            📊
          </span>
          <div style={styles.brand}>
            <div style={styles.brandTitle}>CollabResearch</div>
          </div>
        </div>

        <div style={styles.right}>
          <div
            style={styles.profile}
            onClick={handleProfileClick}
            onKeyDown={handleProfileKeyDown}
            role={onSettingsClick ? "button" : undefined}
            tabIndex={onSettingsClick ? 0 : undefined}
            title={onSettingsClick ? "Open settings" : undefined}
          >
            <div style={styles.avatar}>
              {userName ? userName.charAt(0).toUpperCase() : "U"}
            </div>
            <div style={styles.profileText}>
              <div style={styles.profileName}>{userName || "User"}</div>
              <div style={styles.profileSubtitle}>
                {userUniversity || "KL University"}
              </div>
            </div>
          </div>

          <div style={styles.actionPills}>
            <button onClick={onHomeClick} style={{ ...styles.pill, ...styles.homePill }}>
              home
            </button>
            <button onClick={onLogout} style={{ ...styles.pill, ...styles.logoutPill }}>
              logout
            </button>
          </div>
        </div>
      </header>

      <main style={styles.main}>
        <div style={styles.headerSection}>
          <h1 style={styles.title}>performance</h1>
          <p style={styles.subtitle}>
            Track your productivity, project stats, and research goals
          </p>
        </div>

        <div style={styles.statsSection}>
          <div style={styles.statsGrid}>
            <div style={styles.statCard}>
              <div style={styles.statIcon}>✅</div>
              <div style={styles.statNumber}>{stats.completedTasks}</div>
              <div style={styles.statLabel}>completed tasks</div>
            </div>

            <div style={styles.statCard}>
              <div style={styles.statIcon}>🚀</div>
              <div style={styles.statNumber}>{stats.activeProjects}</div>
              <div style={styles.statLabel}>active projects</div>
            </div>

            <div style={styles.statCard}>
              <div style={styles.statIcon}>🎯</div>
              <div style={styles.statNumber}>{stats.goalsAchieved}</div>
              <div style={styles.statLabel}>goals achieved</div>
            </div>
          </div>
        </div>

        <div style={styles.goalSection}>
          <h2 style={styles.sectionTitle}>research goals</h2>
          <div style={styles.inputRow}>
            <input
              type="text"
              placeholder="Add a new research goal..."
              value={newGoal}
              onChange={(e) => setNewGoal(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleAddGoal()}
              style={styles.input}
            />
            <button
              onClick={handleAddGoal}
              style={styles.addButton}
              disabled={!newGoal.trim()}
            >
              ➕ add goal
            </button>
          </div>

          {goals.length > 0 && (
            <div style={styles.goalList}>
              {goals.map((goal, index) => (
                <div key={index} style={styles.goalItem}>
                  <span style={styles.goalIcon}>🎯</span>
                  <span>{goal}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div style={styles.progressSection}>
          <h2 style={styles.sectionTitle}>overall progress</h2>
          <div style={styles.progressValue}>
            {progress}% complete
          </div>

          <input
            type="range"
            min="0"
            max="100"
            value={progress}
            onChange={handleProgressChange}
            style={styles.slider}
          />

          <div style={styles.progressBar}>
            <div style={{ ...styles.progressFill, width: `${progress}%` }} />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Performance;

const styles = {
  page: {
    fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
    backgroundImage:
      "linear-gradient(to bottom right, #F8FAFC 0%, #E5E7EB 50%, #F3F4F6 100%)",
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column"
  },

  header: {
    backgroundColor: "#FFFFFF",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "16px 32px",
    boxShadow: "0 4px 20px rgba(15, 23, 42, 0.08)",
    position: "sticky",
    top: 0,
    zIndex: 50
  },

  left: {
    display: "flex",
    alignItems: "center",
    gap: 16
  },

  logoIcon: {
    fontSize: 24,
    filter: "drop-shadow(0 2px 4px rgba(34, 197, 94, 0.3))"
  },

  brand: {
    display: "flex",
    flexDirection: "column"
  },

  brandTitle: {
    fontWeight: 700,
    fontSize: "1.3rem",
    color: "#1E293B",
    letterSpacing: "-0.03em"
  },

  right: {
    display: "flex",
    alignItems: "center",
    gap: 24
  },

  profile: {
    display: "flex",
    alignItems: "center",
    gap: 14,
    cursor: "pointer",
    padding: 8,
    borderRadius: 12
  },

  avatar: {
    width: 44,
    height: 44,
    borderRadius: "50%",
    background: "linear-gradient(135deg, #22C55E, #16A34A)",
    color: "#FFFFFF",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 700,
    fontSize: 16,
    boxShadow: "0 4px 16px rgba(34, 197, 94, 0.25)"
  },

  profileText: {
    display: "flex",
    flexDirection: "column",
    gap: 2
  },

  profileName: {
    fontWeight: 600,
    fontSize: "0.95rem",
    color: "#0F172A"
  },

  profileSubtitle: {
    fontSize: "0.8rem",
    color: "#64748B"
  },

  actionPills: {
    display: "flex",
    gap: 12
  },

  pill: {
    padding: "10px 20px",
    borderRadius: 12,
    border: "none",
    cursor: "pointer",
    fontWeight: 600,
    fontSize: "0.9rem",
    transition: "all 0.2s"
  },

  homePill: {
    background: "linear-gradient(135deg, #4F46E5, #7C3AED)",
    color: "#FFFFFF",
    boxShadow: "0 4px 16px rgba(79, 70, 229, 0.3)"
  },

  logoutPill: {
    background: "linear-gradient(135deg, #EF4444, #DC2626)",
    color: "#FFFFFF",
    boxShadow: "0 4px 16px rgba(239, 68, 68, 0.3)"
  },

  main: {
    flex: 1,
    padding: "48px 64px",
    maxWidth: "1400px",
    margin: "0 auto",
    width: "100%"
  },

  headerSection: {
    marginBottom: "48px"
  },

  title: {
    fontSize: "2.5rem",
    fontWeight: 700,
    color: "#0F172A",
    marginBottom: 12,
    letterSpacing: "-0.02em"
  },

  subtitle: {
    fontSize: "1.1rem",
    color: "#64748B",
    lineHeight: 1.6,
    maxWidth: "600px"
  },

  statsSection: {
    marginBottom: "56px"
  },

  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: 32
  },

  statCard: {
    backgroundColor: "#FFFFFF",
    padding: "40px 32px",
    borderRadius: 20,
    textAlign: "center",
    boxShadow: "0 8px 32px rgba(15, 23, 42, 0.12)",
    border: "1px solid #F1F5F9",
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)"
  },

  statIcon: {
    fontSize: "3rem",
    marginBottom: 20,
    display: "block"
  },

  statNumber: {
    fontSize: "3.5rem",
    fontWeight: 700,
    color: "#4F46E5",
    marginBottom: 8,
    lineHeight: 1
  },

  statLabel: {
    fontSize: "1rem",
    color: "#64748B",
    fontWeight: 500,
    textTransform: "lowercase"
  },

  goalSection: {
    marginBottom: "56px"
  },

  sectionTitle: {
    fontSize: "1.75rem",
    fontWeight: 600,
    color: "#0F172A",
    marginBottom: 24,
    letterSpacing: "-0.02em"
  },

  inputRow: {
    display: "flex",
    gap: 16,
    alignItems: "end",
    marginBottom: 32
  },

  input: {
    flex: 1,
    padding: "14px 20px",
    border: "1px solid #E2E8F0",
    borderRadius: 14,
    fontSize: "1rem",
    outline: "none",
    backgroundColor: "#FFFFFF",
    boxShadow: "0 1px 3px rgba(15, 23, 42, 0.06)",
    transition: "all 0.2s",
    minHeight: 56
  },

  addButton: {
    padding: "14px 24px",
    borderRadius: 14,
    border: "none",
    background: "linear-gradient(135deg, #4F46E5, #7C3AED)",
    color: "#FFFFFF",
    cursor: "pointer",
    fontSize: "0.95rem",
    fontWeight: 600,
    boxShadow: "0 4px 16px rgba(79, 70, 229, 0.3)",
    minHeight: 56,
    transition: "all 0.2s",
    opacity: 0.9
  },

  goalList: {
    display: "flex",
    flexDirection: "column",
    gap: 12
  },

  goalItem: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    backgroundColor: "#FFFFFF",
    padding: "20px 24px",
    borderRadius: 16,
    boxShadow: "0 4px 20px rgba(15, 23, 42, 0.08)",
    border: "1px solid #F1F5F9"
  },

  goalIcon: {
    fontSize: "1.5rem",
    flexShrink: 0
  },

  progressSection: {
    backgroundColor: "#FFFFFF",
    padding: "48px",
    borderRadius: 24,
    boxShadow: "0 20px 60px rgba(15, 23, 42, 0.12)",
    border: "1px solid #F1F5F9"
  },

  progressValue: {
    fontSize: "1.25rem",
    fontWeight: 600,
    color: "#0F172A",
    marginBottom: 24,
    textAlign: "center"
  },

  slider: {
    width: "100%",
    height: 8,
    borderRadius: 4,
    background: "#E2E8F0",
    outline: "none",
    appearance: "none",
    marginBottom: 24,
    cursor: "pointer"
  },

  progressBar: {
    width: "100%",
    height: 20,
    backgroundColor: "#F1F5F9",
    borderRadius: 12,
    overflow: "hidden",
    boxShadow: "inset 0 2px 4px rgba(15, 23, 42, 0.06)"
  },

  progressFill: {
    height: "100%",
    background: "linear-gradient(90deg, #4F46E5, #7C3AED)",
    borderRadius: 12,
    transition: "width 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
    boxShadow: "0 0 20px rgba(79, 70, 229, 0.4)"
  }
};
