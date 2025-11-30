import React, { useState } from "react";
import { motion } from "framer-motion";

const allowedUsers = [
  { email: "narasimhachkl11@gmail.com", password: "admin123", name: "narasimha" },
  { email: "nani@gmail.com", password: "nani123", name: "nani" },
  { email: "Amrutha@gmail.com", password: "123", name: "Amrutha" }
];

const styles = {
  page: {
    minHeight: "100vh",
    backgroundImage:
      "linear-gradient(to bottom right, #F8FAFC 0%, #E5E7EB 50%, #F3F4F6 100%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "24px"
  },
  container: {
    width: "100%",
    maxWidth: "960px",
    backgroundColor: "#FFFFFF",
    borderRadius: "16px",
    boxShadow:
      "0 20px 60px rgba(15, 23, 42, 0.18), 0 2px 8px rgba(15, 23, 42, 0.08)",
    overflow: "hidden",
    display: "grid",
    gridTemplateColumns: "1fr",
    position: "relative"
  },
  containerMd: {
    gridTemplateColumns: "1.1fr 1fr"
  },
  leftPanel: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-start",
    padding: "40px",
    gap: "24px",
    backgroundImage: "linear-gradient(to bottom, #4F46E5, #EC4899)",
    color: "#FFFFFF"
  },
  leftTitle: {
    fontSize: "1.9rem",
    fontWeight: 700,
    letterSpacing: "-0.03em"
  },
  leftText: {
    opacity: 0.9,
    fontSize: "0.95rem",
    maxWidth: "320px"
  },
  leftImgWrapper: {
    marginTop: "8px",
    width: "100%"
  },
  leftImg: {
    borderRadius: "14px",
    boxShadow: "0 20px 45px rgba(15,23,42,0.55)",
    maxWidth: "100%",
    objectFit: "cover",
    height: "192px",
    width: "100%"
  },
  leftList: {
    marginTop: "10px",
    listStyle: "none",
    padding: 0,
    fontSize: "0.9rem",
    opacity: 0.95
  },
  leftListItem: {
    marginBottom: "6px"
  },
  rightPanel: {
    padding: "32px",
    paddingTop: "40px",
    paddingBottom: "40px"
  },
  title: {
    fontSize: "1.5rem",
    fontWeight: 600,
    color: "#0F172A"
  },
  subtitle: {
    marginTop: "8px",
    fontSize: "0.85rem",
    color: "#6B7280"
  },
  form: {
    marginTop: "24px"
  },
  field: {
    marginBottom: "16px"
  },
  label: {
    display: "block",
    fontSize: "0.85rem",
    fontWeight: 500,
    color: "#374151"
  },
  input: {
    marginTop: "6px",
    display: "block",
    width: "100%",
    borderRadius: "10px",
    border: "1px solid #E5E7EB",
    padding: "10px 14px",
    fontSize: "0.9rem",
    outline: "none",
    boxShadow: "0 1px 2px rgba(15,23,42,0.04)"
  },
  passwordWrapper: {
    marginTop: "6px",
    position: "relative"
  },
  passwordInput: {
    paddingRight: "64px"
  },
  showBtn: {
    position: "absolute",
    right: "12px",
    top: "50%",
    transform: "translateY(-50%)",
    fontSize: "0.8rem",
    color: "#6B7280",
    background: "none",
    border: "none",
    cursor: "pointer"
  },
  rowBetween: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    fontSize: "0.8rem",
    marginTop: "4px"
  },
  checkboxLabel: {
    display: "inline-flex",
    alignItems: "center",
    gap: "6px"
  },
  checkbox: {
    width: "14px",
    height: "14px",
    borderRadius: "4px",
    border: "1px solid #D1D5DB"
  },
  linkButton: {
    background: "none",
    border: "none",
    padding: 0,
    margin: 0,
    color: "#4F46E5",
    cursor: "pointer",
    textDecoration: "underline",
    fontSize: "0.8rem"
  },
  error: {
    marginTop: "6px",
    fontSize: "0.8rem",
    color: "#DC2626"
  },
  actionsRow: {
    marginTop: "16px",
    display: "flex",
    gap: "10px"
  },
  primaryBtn: {
    flex: 1,
    display: "inline-flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "6px",
    borderRadius: "10px",
    backgroundColor: "#4F46E5",
    color: "#FFFFFF",
    padding: "10px 16px",
    fontSize: "0.9rem",
    fontWeight: 500,
    border: "none",
    cursor: "pointer",
    boxShadow: "0 10px 25px rgba(79,70,229,0.35)"
  },
  primaryBtnDisabled: {
    opacity: 0.6,
    cursor: "default"
  },
  secondaryBtn: {
    borderRadius: "10px",
    border: "1px solid #E5E7EB",
    padding: "10px 16px",
    fontSize: "0.9rem",
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    backgroundColor: "#FFFFFF",
    cursor: "pointer"
  },
  footerText: {
    marginTop: "14px",
    fontSize: "0.8rem",
    textAlign: "center",
    color: "#6B7280"
  },
  footerLink: {
    background: "none",
    border: "none",
    padding: 0,
    margin: 0,
    color: "#4F46E5",
    cursor: "pointer",
    fontWeight: 500,
    fontSize: "0.8rem"
  }
};

export default function Signin({ onSwitchToSignup, onLoginSuccess }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function resetForm() {
    setEmail("");
    setPassword("");
    setError("");
    setShowPassword(false);
  }

  async function handleSignin(e) {
    e && e.preventDefault();
    setError("");
    setLoading(true);

    await new Promise((r) => setTimeout(r, 600));

    const foundUser = allowedUsers.find(
      (u) =>
        u.email.toLowerCase() === email.trim().toLowerCase() &&
        u.password === password
    );

    if (!foundUser) {
      setError("Invalid email or password.");
      setLoading(false);
      return;
    }

    setLoading(false);
    const name = foundUser.name;
    resetForm();
    onLoginSuccess && onLoginSuccess(name);
  }

  const isMediumWidth = typeof window !== "undefined" && window.innerWidth >= 768;

  return (
    <div style={styles.page}>
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.35 }}
        style={{
          ...styles.container,
          ...(isMediumWidth ? styles.containerMd : {})
        }}
      >
        {isMediumWidth && (
          <div style={styles.leftPanel}>
            <motion.h3
              initial={{ x: -20 }}
              animate={{ x: 0 }}
              style={styles.leftTitle}
            >
              Welcome back
            </motion.h3>
            <p style={styles.leftText}>
              Fast, secure sign in — redesigned for clarity and accessibility.
            </p>

            <div style={styles.leftImgWrapper}>
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=60"
                alt="decorative"
                style={styles.leftImg}
              />
            </div>

            <ul style={styles.leftList}>
              <li style={styles.leftListItem}>• Clear inline errors</li>
              <li style={styles.leftListItem}>• Modern, responsive layout</li>
              <li style={styles.leftListItem}>• Smooth, subtle animations</li>
            </ul>
          </div>
        )}

        <div style={styles.rightPanel}>
          <h2 style={styles.title}>Sign in to your account</h2>
          <p style={styles.subtitle}>
            Use your registered email and password to access the research
            workspace.
          </p>

          <form onSubmit={handleSignin} style={styles.form}>
            <div style={styles.field}>
              <label htmlFor="email" style={styles.label}>
                Email
              </label>
              <input
                id="email"
                type="email"
                style={styles.input}
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                aria-label="email"
              />
            </div>

            <div style={styles.field}>
              <label htmlFor="password" style={styles.label}>
                Password
              </label>
              <div style={styles.passwordWrapper}>
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  style={{ ...styles.input, ...styles.passwordInput }}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  aria-label="password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  style={styles.showBtn}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <div style={styles.rowBetween}>
              <label style={styles.checkboxLabel}>
                <input type="checkbox" style={styles.checkbox} />
                <span style={{ color: "#4B5563" }}>Remember me</span>
              </label>

              <button type="button" style={styles.linkButton}>
                Forgot password?
              </button>
            </div>

            {error && <div style={styles.error}>{error}</div>}

            <div style={styles.actionsRow}>
              <button
                type="submit"
                disabled={loading}
                style={{
                  ...styles.primaryBtn,
                  ...(loading ? styles.primaryBtnDisabled : {})
                }}
              >
                {loading ? "Signing in..." : "Sign in"}
              </button>

              <button
                type="button"
                onClick={() => {
                  setEmail("guest@example.com");
                  setPassword("guest123");
                }}
                style={styles.secondaryBtn}
              >
                Demo
              </button>
            </div>

            <p style={styles.footerText}>
              Don’t have an account?{" "}
              <button
                type="button"
                onClick={() => onSwitchToSignup && onSwitchToSignup()}
                style={styles.footerLink}
              >
                Create account
              </button>
            </p>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
