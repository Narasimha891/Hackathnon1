import React, { useEffect, useState } from "react";

const WorkLogs = ({ onHomeClick, onLogout, onSettingsClick, userName, userUniversity }) => {
  const [logs, setLogs] = useState([]);
  const [formData, setFormData] = useState({
    date: "",
    task: "",
    hours: "",
    notes: "",
  });

  // Load or create sample logs
  useEffect(() => {
    const existing = JSON.parse(localStorage.getItem("worklogs") || "[]");
    if (existing.length === 0) {
      const samples = [
        {
          id: 1,
          date: "2025-11-28",
          task: "Implemented AI-based report generator",
          hours: 4,
          notes: "Used Python and TensorFlow for model evaluation.",
        },
        {
          id: 2,
          date: "2025-11-29",
          task: "Team meeting with supervisor",
          hours: 2,
          notes: "Discussed progress and next milestones.",
        },
        {
          id: 3,
          date: "2025-11-30",
          task: "Frontend Integration",
          hours: 3,
          notes: "Integrated charts into dashboard UI.",
        },
      ];
      localStorage.setItem("worklogs", JSON.stringify(samples));
      setLogs(samples);
    } else {
      setLogs(existing);
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddLog = () => {
    if (!formData.task.trim() || !formData.hours) return;
    const newLog = { 
      ...formData, 
      id: Date.now(),
      hours: parseFloat(formData.hours)
    };
    const updated = [...logs, newLog];
    setLogs(updated);
    localStorage.setItem("worklogs", JSON.stringify(updated));
    setFormData({ date: "", task: "", hours: "", notes: "" });
  };

  const handleDeleteLog = (id) => {
    const updated = logs.filter((log) => log.id !== id);
    setLogs(updated);
    localStorage.setItem("worklogs", JSON.stringify(updated));
  };

  const handleProfileClick = () => {
    if (onSettingsClick) onSettingsClick();
  };

  const handleProfileKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleProfileClick();
    }
  };

  const totalHours = logs.reduce((sum, log) => sum + (log.hours || 0), 0);

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <div style={styles.left}>
          <span role="img" aria-label="worklog" style={styles.logoIcon}>
            📝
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
            role="button"
            tabIndex={0}
            title="Open settings"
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
          <h1 style={styles.title}>work logs</h1>
          <p style={styles.subtitle}>
            Track your daily research activities and time spent
          </p>
        </div>

        <div style={styles.statsRow}>
          <div style={styles.statCard}>
            <div style={styles.statNumber}>{logs.length}</div>
            <div style={styles.statLabel}>total entries</div>
          </div>
          <div style={styles.statCard}>
            <div style={styles.statNumber}>{totalHours.toFixed(1)}h</div>
            <div style={styles.statLabel}>total hours</div>
          </div>
          <div style={styles.statCard}>
            <div style={styles.statNumber}>
              {logs.length > 0 ? ((totalHours / logs.length).toFixed(1)) : 0}h
            </div>
            <div style={styles.statLabel}>avg per entry</div>
          </div>
        </div>

        <div style={styles.formSection}>
          <div style={styles.inputGrid}>
            <div style={styles.formGroup}>
              <label style={styles.label}>date</label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                style={styles.input}
              />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>task</label>
              <input
                type="text"
                name="task"
                placeholder="What did you work on?"
                value={formData.task}
                onChange={handleChange}
                onKeyDown={(e) => e.key === "Enter" && handleAddLog()}
                style={styles.input}
              />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>hours</label>
              <input
                type="number"
                name="hours"
                placeholder="0.0"
                min="0"
                max="24"
                step="0.5"
                value={formData.hours}
                onChange={handleChange}
                style={styles.input}
              />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>notes</label>
              <input
                type="text"
                name="notes"
                placeholder="Optional notes..."
                value={formData.notes}
                onChange={handleChange}
                style={styles.input}
              />
            </div>
          </div>
          <button 
            onClick={handleAddLog} 
            disabled={!formData.task.trim() || !formData.hours}
            style={styles.addButton}
          >
            ➕ add log entry
          </button>
        </div>

        <div style={styles.logsSection}>
          <div style={styles.sectionHeader}>
            <h2 style={styles.sectionTitle}>recent entries</h2>
            {logs.length > 0 && (
              <div style={styles.logStats}>
                <span>{logs.length} entries</span>
                <span>{totalHours.toFixed(1)}h total</span>
              </div>
            )}
          </div>

          {logs.length === 0 ? (
            <div style={styles.emptyState}>
              <span style={styles.emptyIcon}>📝</span>
              <p style={styles.emptyText}>
                No work logs yet. Add your first entry above to get started!
              </p>
            </div>
          ) : (
            <div style={styles.logsGrid}>
              {logs.slice(-6).reverse().map((log) => (
                <div key={log.id} style={styles.logCard}>
                  <div style={styles.logHeader}>
                    <div style={styles.logDate}>{log.date}</div>
                    <div style={styles.logHours}>{log.hours}h</div>
                    <button
                      onClick={() => handleDeleteLog(log.id)}
                      style={styles.deleteButton}
                      aria-label="delete log"
                    >
                      ✕
                    </button>
                  </div>
                  <div style={styles.logTask}>{log.task}</div>
                  {log.notes && (
                    <div style={styles.logNotes}>{log.notes}</div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default WorkLogs;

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
    filter: "drop-shadow(0 2px 4px rgba(236, 72, 153, 0.3))"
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
    background: "linear-gradient(135deg, #EC4899, #DB2777)",
    color: "#FFFFFF",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 700,
    fontSize: 16,
    boxShadow: "0 4px 16px rgba(236, 72, 153, 0.25)"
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

  statsRow: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: 24,
    marginBottom: "48px"
  },

  statCard: {
    backgroundColor: "#FFFFFF",
    padding: "32px 24px",
    borderRadius: 20,
    textAlign: "center",
    boxShadow: "0 8px 32px rgba(15, 23, 42, 0.12)",
    border: "1px solid #F1F5F9"
  },

  statNumber: {
    fontSize: "2.5rem",
    fontWeight: 700,
    color: "#EC4899",
    marginBottom: 4,
    lineHeight: 1
  },

  statLabel: {
    fontSize: "0.95rem",
    color: "#64748B",
    fontWeight: 500,
    textTransform: "lowercase"
  },

  formSection: {
    marginBottom: "56px"
  },

  inputGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
    gap: 20,
    marginBottom: 24
  },

  formGroup: {
    display: "flex",
    flexDirection: "column",
    gap: 8
  },

  label: {
    fontSize: "0.9rem",
    fontWeight: 500,
    color: "#374151",
    textTransform: "lowercase"
  },

  input: {
    padding: "14px 20px",
    border: "1px solid #E2E8F0",
    borderRadius: 14,
    fontSize: "1rem",
    outline: "none",
    backgroundColor: "#FFFFFF",
    boxShadow: "0 1px 3px rgba(15, 23, 42, 0.06)",
    transition: "all 0.2s",
    height: 56
  },

  addButton: {
    background: "linear-gradient(135deg, #EC4899, #DB2777)",
    color: "#FFFFFF",
    padding: "16px 32px",
    border: "none",
    borderRadius: 16,
    cursor: "pointer",
    fontSize: "1rem",
    fontWeight: 600,
    boxShadow: "0 10px 30px rgba(236, 72, 153, 0.3)",
    transition: "all 0.2s",
    alignSelf: "flex-start",
    opacity: 0.9
  },

  logsSection: {},

  sectionHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 32
  },

  sectionTitle: {
    fontSize: "1.75rem",
    fontWeight: 600,
    color: "#0F172A",
    margin: 0,
    letterSpacing: "-0.02em"
  },

  logStats: {
    display: "flex",
    gap: 24,
    fontSize: "0.9rem",
    color: "#64748B"
  },

  logsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(380px, 1fr))",
    gap: 24
  },

  logCard: {
    backgroundColor: "#FFFFFF",
    padding: "28px",
    borderRadius: 20,
    boxShadow: "0 8px 32px rgba(15, 23, 42, 0.12)",
    border: "1px solid #F1F5F9",
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)"
  },

  logHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16
  },

  logDate: {
    fontSize: "0.95rem",
    color: "#64748B",
    fontWeight: 500
  },

  logHours: {
    background: "linear-gradient(135deg, #F3F4F6, #E5E7EB)",
    color: "#475569",
    padding: "4px 12px",
    borderRadius: 20,
    fontSize: "0.85rem",
    fontWeight: 500
  },

  logTask: {
    fontSize: "1.1rem",
    fontWeight: 600,
    color: "#0F172A",
    marginBottom: 12,
    lineHeight: 1.4
  },

  logNotes: {
    fontSize: "0.95rem",
    color: "#64748B",
    lineHeight: 1.6
  },

  deleteButton: {
    background: "linear-gradient(135deg, #EF4444, #DC2626)",
    border: "none",
    borderRadius: "50%",
    width: 32,
    height: 32,
    color: "#FFFFFF",
    cursor: "pointer",
    fontSize: "1rem",
    fontWeight: 600,
    boxShadow: "0 4px 12px rgba(239, 68, 68, 0.3)",
    transition: "all 0.2s"
  },

  emptyState: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "80px 40px",
    backgroundColor: "#F8FAFC",
    borderRadius: 24,
    border: "2px dashed #E2E8F0",
    textAlign: "center",
    color: "#64748B",
    gridColumn: "1 / -1"
  },

  emptyIcon: {
    fontSize: "4rem",
    marginBottom: 24,
    opacity: 0.6
  },

  emptyText: {
    fontSize: "1.1rem",
    lineHeight: 1.6,
    maxWidth: 400
  }
};
