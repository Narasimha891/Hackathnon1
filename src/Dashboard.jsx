import React, { useState } from "react";

const Dashboard = ({
  onLogout,
  onProjectsClick,
  onSettingsClick,
  onRemindersClick,
  onPerformanceClick,
  onWorkLogsClick,
  userName,
  userUniversity,
  onHomeClick,
}) => {
  const [showNotifications, setShowNotifications] = useState(false);

  const notifications = [
    "📢 Research paper submission due next week",
    "🧠 New AI project idea uploaded by your team",
    "📅 Meeting scheduled with your mentor tomorrow",
    "✅ You completed 80% of your project tasks!",
  ];

  const toggleNotifications = () => setShowNotifications((s) => !s);

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <div style={styles.left}>
          <span role="img" aria-label="research" style={styles.logoIcon}>
            🔬
          </span>
          <div style={styles.brand}>
            <div style={styles.brandTitle}>CollabResearch</div>
          </div>
        </div>

        <div style={styles.right}>
          <div style={styles.notificationContainer}>
            <button
              onClick={toggleNotifications}
              style={styles.bellButton}
              aria-label="notifications"
            >
              <span style={styles.bellIcon}>🔔</span>
              <span style={styles.unreadDot} />
            </button>

            {showNotifications && (
              <div style={styles.notificationBox}>
                <div style={styles.notificationHeader}>
                  Notifications
                  <button
                    onClick={toggleNotifications}
                    style={styles.notificationClose}
                    aria-label="close notifications"
                  >
                    ✕
                  </button>
                </div>
                {notifications.map((note, index) => (
                  <div key={index} style={styles.notificationItem}>
                    {note}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div style={styles.profile} onClick={onSettingsClick}>
            <div style={styles.avatar}>
              {userUniversity?.slice(0, 3).toUpperCase() || "KLU"}
            </div>

            <div style={styles.profileText}>
              <div style={styles.profileName}>
                {userName || "User"}
              </div>
              <div style={styles.profileSubtitle}>
                {userUniversity || "KL University"}
              </div>
            </div>
          </div>

          <div style={styles.actionPills}>
            <button
              onClick={onHomeClick}
              style={{ ...styles.pill, ...styles.homePill }}
            >
              home
            </button>
            <button
              onClick={onLogout}
              style={{ ...styles.pill, ...styles.logoutPill }}
            >
              logout
            </button>
          </div>
        </div>
      </header>

      <main style={styles.main}>
        <div style={styles.welcomeSection}>
          <h1 style={styles.welcome}>
            welcome back 👋 {userName || "researcher"}
          </h1>
          <p style={styles.description}>
            Manage your collaborative research workspace, track progress, and stay
            connected with your team.
          </p>
        </div>

        <div style={styles.cardContainer}>
          <div style={styles.card} onClick={onProjectsClick}>
            <div style={styles.cardIcon}>📁</div>
            <h3 style={styles.cardTitle}>projects</h3>
            <p style={styles.cardText}>
              View and manage your ongoing research projects
            </p>
          </div>

          <div style={styles.card} onClick={onRemindersClick}>
            <div style={styles.cardIcon}>⏰</div>
            <h3 style={styles.cardTitle}>reminders</h3>
            <p style={styles.cardText}>Set and track your deadlines</p>
          </div>

          <div style={styles.card} onClick={onPerformanceClick}>
            <div style={styles.cardIcon}>📊</div>
            <h3 style={styles.cardTitle}>performance</h3>
            <p style={styles.cardText}>Check analytics and reports</p>
          </div>

          <div style={styles.card} onClick={onWorkLogsClick}>
            <div style={styles.cardIcon}>📝</div>
            <h3 style={styles.cardTitle}>worklogs</h3>
            <p style={styles.cardText}>Record daily research activities</p>
          </div>

          <div style={styles.card} onClick={onSettingsClick}>
            <div style={styles.cardIcon}>⚙</div>
            <h3 style={styles.cardTitle}>settings</h3>
            <p style={styles.cardText}>Customize your workspace</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;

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
    filter: "drop-shadow(0 2px 4px rgba(79, 70, 229, 0.3))"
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

  notificationContainer: {
    position: "relative"
  },

  bellButton: {
    border: "none",
    background: "transparent",
    cursor: "pointer",
    padding: 10,
    borderRadius: 12,
    display: "flex",
    alignItems: "center",
    gap: 6,
    position: "relative"
  },

  bellIcon: {
    fontSize: 20
  },

  unreadDot: {
    position: "absolute",
    right: 4,
    top: 4,
    width: 10,
    height: 10,
    borderRadius: "50%",
    background: "#F59E0B",
    boxShadow: "0 0 0 3px #FFFFFF"
  },

  notificationBox: {
    position: "absolute",
    top: 48,
    right: 0,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    boxShadow: "0 20px 60px rgba(15, 23, 42, 0.20)",
    width: 340,
    maxHeight: 400,
    overflow: "hidden",
    border: "1px solid #E2E8F0"
  },

  notificationHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "20px 24px 12px",
    fontSize: "1.1rem",
    fontWeight: 600,
    color: "#0F172A",
    borderBottom: "1px solid #F1F5F9"
  },

  notificationClose: {
    background: "none",
    border: "none",
    fontSize: "1.1rem",
    color: "#94A3B8",
    cursor: "pointer",
    padding: 4,
    borderRadius: 4
  },

  notificationItem: {
    padding: "14px 24px",
    fontSize: "0.9rem",
    color: "#475569",
    borderBottom: "1px solid #F8FAFC",
    cursor: "pointer",
    transition: "background-color 0.2s"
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
    background: "linear-gradient(135deg, #4F46E5, #7C3AED)",
    color: "#FFFFFF",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 700,
    fontSize: 14,
    boxShadow: "0 4px 16px rgba(79, 70, 229, 0.25)"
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

  welcomeSection: {
    marginBottom: "48px"
  },

  welcome: {
    fontSize: "2.5rem",
    fontWeight: 700,
    color: "#0F172A",
    marginBottom: 12,
    letterSpacing: "-0.02em"
  },

  description: {
    fontSize: "1.1rem",
    color: "#64748B",
    lineHeight: 1.6,
    maxWidth: "600px"
  },

  cardContainer: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: 32
  },

  card: {
    backgroundColor: "#FFFFFF",
    padding: "32px",
    borderRadius: 20,
    boxShadow: "0 8px 32px rgba(15, 23, 42, 0.12)",
    cursor: "pointer",
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
    border: "1px solid #F1F5F9",
    position: "relative",
    overflow: "hidden"
  },

  cardIcon: {
    fontSize: "2.2rem",
    marginBottom: 16
  },

  cardTitle: {
    marginBottom: 12,
    fontSize: "1.3rem",
    color: "#4F46E5",
    fontWeight: 600,
    letterSpacing: "-0.02em"
  },

  cardText: {
    color: "#64748B",
    fontSize: "0.95rem",
    lineHeight: 1.6
  }
};
