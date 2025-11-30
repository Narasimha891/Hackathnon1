import React, { useState, useEffect } from "react";

const Reminders = ({ onHomeClick, onLogout, onSettingsClick, userName, userUniversity }) => {
  const [reminders, setReminders] = useState([]);
  const [newReminder, setNewReminder] = useState("");

  useEffect(() => {
    const existing = JSON.parse(localStorage.getItem("reminders") || "[]");
    if (existing.length === 0) {
      const samples = [
        { id: 1, text: "Submit AI project draft", date: "2025-11-10" },
        { id: 2, text: "Team meeting with mentor", date: "2025-11-08" },
        { id: 3, text: "Backup research data", date: "2025-11-12" },
      ];
      localStorage.setItem("reminders", JSON.stringify(samples));
      setReminders(samples);
    } else {
      setReminders(existing);
    }
  }, []);

  const handleAdd = () => {
    if (!newReminder.trim()) return;
    const newItem = {
      id: Date.now(),
      text: newReminder.trim(),
      date: new Date().toISOString().slice(0, 10),
    };
    const updated = [...reminders, newItem];
    setReminders(updated);
    localStorage.setItem("reminders", JSON.stringify(updated));
    setNewReminder("");
  };

  const handleDelete = (id) => {
    const updated = reminders.filter((r) => r.id !== id);
    setReminders(updated);
    localStorage.setItem("reminders", JSON.stringify(updated));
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

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <div style={styles.left}>
          <span role="img" aria-label="research" style={styles.logoIcon}>
            ⏰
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
          <h2 style={styles.title}>reminders</h2>
          <p style={styles.subtitle}>
            Stay organized with your research deadlines and tasks
          </p>
        </div>

        <div style={styles.inputSection}>
          <div style={styles.inputRow}>
            <input
              type="text"
              placeholder="Add a new reminder..."
              value={newReminder}
              onChange={(e) => setNewReminder(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleAdd()}
              style={styles.input}
            />
            <button onClick={handleAdd} style={styles.addButton} disabled={!newReminder.trim()}>
              ➕ add
            </button>
          </div>
        </div>

        <div style={styles.listContainer}>
          {reminders.length === 0 ? (
            <div style={styles.emptyState}>
              <span style={styles.emptyIcon}>📝</span>
              <p style={styles.emptyText}>No reminders yet. Add one above to get started!</p>
            </div>
          ) : (
            <ul style={styles.list}>
              {reminders.map((r) => (
                <li key={r.id} style={styles.item}>
                  <div style={styles.itemContent}>
                    <div style={styles.dateBadge}>{r.date}</div>
                    <span style={styles.itemText}>{r.text}</span>
                  </div>
                  <button
                    onClick={() => handleDelete(r.id)}
                    style={styles.deleteButton}
                    aria-label="delete reminder"
                  >
                    ✕
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </main>
    </div>
  );
};

export default Reminders;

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
    filter: "drop-shadow(0 2px 4px rgba(251, 191, 36, 0.3))"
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
    background: "linear-gradient(135deg, #FBBF24, #F59E0B)",
    color: "#FFFFFF",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 700,
    fontSize: 16,
    boxShadow: "0 4px 16px rgba(251, 191, 36, 0.25)"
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
    maxWidth: "1200px",
    margin: "0 auto",
    width: "100%"
  },

  headerSection: {
    marginBottom: "40px"
  },

  title: {
    fontSize: "2.25rem",
    fontWeight: 700,
    color: "#0F172A",
    marginBottom: 8,
    letterSpacing: "-0.02em"
  },

  subtitle: {
    fontSize: "1.1rem",
    color: "#64748B",
    lineHeight: 1.6
  },

  inputSection: {
    marginBottom: "40px"
  },

  inputRow: {
    display: "flex",
    gap: 16,
    alignItems: "end"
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
    background: "linear-gradient(135deg, #10B981, #059669)",
    color: "#FFFFFF",
    cursor: "pointer",
    fontSize: "0.95rem",
    fontWeight: 600,
    boxShadow: "0 4px 16px rgba(16, 185, 129, 0.3)",
    minHeight: 56,
    transition: "all 0.2s",
    opacity: 0.9
  },

  listContainer: {
    flex: 1
  },

  list: {
    listStyle: "none",
    padding: 0,
    margin: 0
  },

  item: {
    backgroundColor: "#FFFFFF",
    padding: "24px",
    borderRadius: 16,
    marginBottom: 16,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 16,
    boxShadow: "0 4px 20px rgba(15, 23, 42, 0.08)",
    border: "1px solid #F1F5F9",
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)"
  },

  itemContent: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    gap: 12
  },

  dateBadge: {
    display: "inline-block",
    background: "linear-gradient(135deg, #F3F4F6, #E5E7EB)",
    color: "#475569",
    padding: "4px 12px",
    borderRadius: 20,
    fontSize: "0.8rem",
    fontWeight: 500,
    alignSelf: "flex-start"
  },

  itemText: {
    fontSize: "1rem",
    color: "#1E293B",
    lineHeight: 1.6
  },

  deleteButton: {
    background: "linear-gradient(135deg, #EF4444, #DC2626)",
    border: "none",
    borderRadius: "50%",
    width: 40,
    height: 40,
    color: "#FFFFFF",
    cursor: "pointer",
    fontSize: "1.1rem",
    fontWeight: 600,
    boxShadow: "0 4px 12px rgba(239, 68, 68, 0.3)",
    transition: "all 0.2s",
    flexShrink: 0
  },

  emptyState: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "80px 40px",
    backgroundColor: "#F8FAFC",
    borderRadius: 20,
    border: "2px dashed #E2E8F0",
    textAlign: "center",
    color: "#64748B"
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
