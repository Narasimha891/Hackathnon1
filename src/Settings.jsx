import React, { useState, useEffect } from "react";

const Settings = ({ onLogout, onHomeClick, userName, userUniversity }) => {
  const [profile, setProfile] = useState({
    firstName: localStorage.getItem("profile.firstName") || "Narasimha",
    lastName: localStorage.getItem("profile.lastName") || "Chakravarthy",
    email: localStorage.getItem("profile.email") || "narasimhachkl11@gmail.com",
    phone: localStorage.getItem("profile.phone") || "+91 1234567890",
    city: localStorage.getItem("profile.city") || "Vaddeswaram, AP",
    country: localStorage.getItem("profile.country") || "India",
    designation: localStorage.getItem("profile.designation") || "Student",
  });

  useEffect(() => {
    // Load profile on mount
    const keys = ["firstName", "lastName", "email", "phone", "city", "country", "designation"];
    keys.forEach(key => {
      const value = localStorage.getItem(`profile.${key}`);
      if (value) {
        setProfile(prev => ({ ...prev, [key]: value }));
      }
    });
  }, []);

  const handleChange = (key) => (e) => {
    setProfile({ ...profile, [key]: e.target.value });
  };

  const handleSave = (e) => {
    e.preventDefault();
    Object.entries(profile).forEach(([k, v]) => {
      localStorage.setItem(`profile.${k}`, v);
    });
    alert("Profile saved successfully!");
  };

  const handleProfileClick = () => {
    // Already in settings, no action needed
  };

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <div style={styles.left}>
          <span role="img" aria-label="settings" style={styles.logoIcon}>
            ⚙
          </span>
          <div style={styles.brand}>
            <div style={styles.brandTitle}>CollabResearch</div>
          </div>
        </div>

        <div style={styles.right}>
          <div
            style={styles.profile}
            onClick={handleProfileClick}
            role="button"
            tabIndex={0}
            title="Settings"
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

      <main style={styles.mainContent}>
        <div style={styles.leftColumn}>
          <div style={styles.profileSummaryCard}>
            <div style={styles.avatarContainer}>
              <span style={styles.avatarIcon}>👨‍🎓</span>
            </div>
            <h3 style={styles.summaryName}>
              {profile.firstName} {profile.lastName}
            </h3>
            <p style={styles.summaryLocation}>
              {profile.city}
              <br />
              {profile.country}
            </p>
            <div style={styles.summaryDetails}>
              <div style={styles.detailItem}>
                <span style={styles.detailIcon}>🎓</span>
                {profile.designation}
              </div>
              <div style={styles.detailItem}>
                <span style={styles.detailIcon}>📧</span>
                {profile.email}
              </div>
              <div style={styles.detailItem}>
                <span style={styles.detailIcon}>📞</span>
                {profile.phone}
              </div>
            </div>
          </div>
        </div>

        <div style={styles.centerColumn}>
          <div style={styles.editFormCard}>
            <h2 style={styles.editTitle}>edit profile</h2>
            <form onSubmit={handleSave} style={styles.form}>
              <div style={styles.formRow}>
                <div style={styles.formGroup}>
                  <label style={styles.label}>first name</label>
                  <input
                    type="text"
                    value={profile.firstName}
                    onChange={handleChange("firstName")}
                    style={styles.input}
                  />
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.label}>last name</label>
                  <input
                    type="text"
                    value={profile.lastName}
                    onChange={handleChange("lastName")}
                    style={styles.input}
                  />
                </div>
              </div>

              <div style={styles.formRow}>
                <div style={styles.formGroup}>
                  <label style={styles.label}>email</label>
                  <input
                    type="email"
                    value={profile.email}
                    onChange={handleChange("email")}
                    style={styles.input}
                  />
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.label}>phone</label>
                  <div style={styles.phoneInputGroup}>
                    <span style={styles.flagIcon}>🇮🇳 +91</span>
                    <input
                      type="tel"
                      maxLength="10"
                      value={profile.phone.replace(/^\+91\s?/, "")}
                      onChange={(e) => {
                        let val = e.target.value.replace(/\D/g, "");
                        if (val.length > 10) return;
                        setProfile({ ...profile, phone: `+91 ${val}` });
                      }}
                      style={styles.phoneInput}
                    />
                  </div>
                </div>
              </div>

              <div style={styles.formRow}>
                <div style={styles.formGroup}>
                  <label style={styles.label}>city</label>
                  <input
                    type="text"
                    value={profile.city}
                    onChange={handleChange("city")}
                    style={styles.input}
                  />
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.label}>nationality</label>
                  <select
                    style={styles.selectInput}
                    value={profile.country}
                    onChange={handleChange("country")}
                  >
                    <option>India</option>
                    <option>USA</option>
                    <option>UK</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>

              <div style={styles.formRow}>
                <div style={styles.formGroup}>
                  <label style={styles.label}>designation</label>
                  <select
                    style={styles.selectInput}
                    value={profile.designation}
                    onChange={handleChange("designation")}
                  >
                    <option>Student</option>
                    <option>Researcher</option>
                    <option>HTE</option>
                    <option>Team Lead</option>
                    <option>Professor</option>
                  </select>
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.label}>password</label>
                  <input
                    type="password"
                    placeholder="••••••••"
                    style={styles.input}
                  />
                </div>
              </div>

              <button type="submit" style={styles.saveButton}>
                save changes
              </button>
            </form>
          </div>
        </div>

        <div style={styles.rightColumn}>
          <div style={styles.articlesCard}>
            <h3 style={styles.rightCardTitle}>published articles</h3>
            <div style={styles.articleGrid}>
              {[
                "AI Research Methods",
                "Collaborative Platforms",
                "Data Analysis",
                "Web Development",
                "Research Synergy",
                "Hackathon Projects",
              ].map((item) => (
                <div key={item} style={styles.articleItem}>
                  <span style={styles.documentIcon}>📄</span>
                  <p style={styles.articleText}>{item}</p>
                </div>
              ))}
            </div>
          </div>

          <div style={styles.workedWithCard}>
            <h3 style={styles.rightCardTitle}>collaborators</h3>
            <p style={styles.workedWithSubtitle}>worked with</p>
            <div style={styles.collaboratorGrid}>
              {[
                "Dr. Rajesh K",
                "Amrutha M",
                "Nani Reddy",
                "Prof. Kumar S",
                "Dr. Priya V",
                "Team Lead",
              ].map((name, index) => (
                <div key={index} style={styles.collaboratorItem}>
                  <span style={styles.collaboratorAvatar}>👤</span>
                  <p style={styles.collaboratorName}>{name}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Settings;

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
    filter: "drop-shadow(0 2px 4px rgba(251, 146, 60, 0.3))"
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
    background: "linear-gradient(135deg, #FB923C, #F97316)",
    color: "#FFFFFF",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 700,
    fontSize: 16,
    boxShadow: "0 4px 16px rgba(251, 146, 60, 0.25)"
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

  mainContent: {
    display: "grid",
    gridTemplateColumns: "320px 1fr 360px",
    gap: "32px",
    padding: "48px 64px",
    maxWidth: "1600px",
    margin: "0 auto",
    width: "100%"
  },

  leftColumn: {
    display: "flex",
    flexDirection: "column"
  },

  profileSummaryCard: {
    backgroundColor: "#FFFFFF",
    padding: "40px 32px",
    borderRadius: 24,
    boxShadow: "0 20px 60px rgba(15, 23, 42, 0.12)",
    border: "1px solid #F1F5F9",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    textAlign: "center",
    height: "fit-content"
  },

  avatarContainer: {
    width: 96,
    height: 96,
    background: "linear-gradient(135deg, #F8FAFC, #E2E8F0)",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 24,
    boxShadow: "0 8px 32px rgba(15, 23, 42, 0.15)"
  },

  avatarIcon: {
    fontSize: "3.5rem"
  },

  summaryName: {
    margin: "0 0 8px 0",
    fontSize: "1.75rem",
    fontWeight: 700,
    color: "#0F172A",
    letterSpacing: "-0.02em"
  },

  summaryLocation: {
    fontSize: "1rem",
    color: "#64748B",
    margin: "0 0 32px 0",
    lineHeight: 1.5
  },

  summaryDetails: {
    width: "100%",
    display: "flex",
    flexDirection: "column",
    gap: 16
  },

  detailItem: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    padding: "12px 16px",
    background: "#F8FAFC",
    borderRadius: 12,
    fontSize: "0.95rem",
    color: "#374151"
  },

  detailIcon: {
    fontSize: "1.25rem",
    width: 24,
    textAlign: "center"
  },

  centerColumn: {
    display: "flex",
    flexDirection: "column",
    gap: 32
  },

  editFormCard: {
    backgroundColor: "#FFFFFF",
    padding: "48px",
    borderRadius: 24,
    boxShadow: "0 20px 60px rgba(15, 23, 42, 0.12)",
    border: "1px solid #F1F5F9"
  },

  editTitle: {
    fontSize: "2rem",
    fontWeight: 700,
    color: "#0F172A",
    marginBottom: 32,
    letterSpacing: "-0.02em"
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: 24
  },

  formRow: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 24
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

  selectInput: {
    padding: "14px 20px",
    border: "1px solid #E2E8F0",
    borderRadius: 14,
    fontSize: "1rem",
    outline: "none",
    backgroundColor: "#FFFFFF",
    boxShadow: "0 1px 3px rgba(15, 23, 42, 0.06)",
    transition: "all 0.2s",
    height: 56,
    appearance: "none",
    backgroundImage:
      "url(\"data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='m6 8 4 4 4-4'/%3e%3c/svg%3e\")",
    backgroundPosition: "right 16px center",
    backgroundRepeat: "no-repeat",
    backgroundSize: "16px",
    paddingRight: "52px"
  },

  phoneInputGroup: {
    display: "flex",
    border: "1px solid #E2E8F0",
    borderRadius: 14,
    overflow: "hidden",
    height: 56
  },

  flagIcon: {
    padding: "0 16px",
    background: "#F8FAFC",
    borderRight: "1px solid #E2E8F0",
    display: "flex",
    alignItems: "center",
    fontSize: "0.95rem",
    color: "#64748B"
  },

  phoneInput: {
    flex: 1,
    padding: "14px 20px",
    border: "none",
    outline: "none",
    fontSize: "1rem",
    background: "transparent"
  },

  saveButton: {
    background: "linear-gradient(135deg, #10B981, #059669)",
    color: "#FFFFFF",
    padding: "16px 40px",
    border: "none",
    borderRadius: 16,
    cursor: "pointer",
    fontSize: "1rem",
    fontWeight: 600,
    boxShadow: "0 10px 30px rgba(16, 185, 129, 0.3)",
    transition: "all 0.2s",
    alignSelf: "flex-start",
    marginTop: 16
  },

  rightColumn: {
    display: "flex",
    flexDirection: "column",
    gap: 32
  },

  articlesCard: {
    backgroundColor: "#FFFFFF",
    padding: "32px",
    borderRadius: 24,
    boxShadow: "0 20px 60px rgba(15, 23, 42, 0.12)",
    border: "1px solid #F1F5F9"
  },

  workedWithCard: {
    backgroundColor: "#FFFFFF",
    padding: "32px",
    borderRadius: 24,
    boxShadow: "0 20px 60px rgba(15, 23, 42, 0.12)",
    border: "1px solid #F1F5F9"
  },

  rightCardTitle: {
    fontSize: "1.5rem",
    fontWeight: 600,
    color: "#0F172A",
    marginBottom: 24,
    letterSpacing: "-0.02em"
  },

  workedWithSubtitle: {
    fontSize: "0.95rem",
    color: "#64748B",
    marginBottom: 24
  },

  articleGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
    gap: 16
  },

  articleItem: {
    cursor: "pointer",
    padding: "20px 16px",
    borderRadius: 16,
    background: "#F8FAFC",
    textAlign: "center",
    transition: "all 0.2s",
    height: 120,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center"
  },

  documentIcon: {
    fontSize: "2rem",
    marginBottom: 12
  },

  articleText: {
    fontSize: "0.85rem",
    color: "#475569",
    lineHeight: 1.4,
    margin: 0
  },

  collaboratorGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
    gap: 16
  },

  collaboratorItem: {
    cursor: "pointer",
    textAlign: "center",
    padding: "16px 12px"
  },

  collaboratorAvatar: {
    width: 56,
    height: 56,
    borderRadius: "50%",
    background: "linear-gradient(135deg, #E2E8F0, #F1F5F9)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "0 auto 8px",
    fontSize: "1.5rem"
  },

  collaboratorName: {
    fontSize: "0.85rem",
    color: "#374151",
    margin: 0,
    lineHeight: 1.3
  }
};
