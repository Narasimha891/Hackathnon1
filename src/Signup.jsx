import React, { useState } from "react";

const Signup = ({ onSwitchToSignin }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSignup = (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    alert("Signup successful! (Demo)");
    onSwitchToSignin && onSwitchToSignin();
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <div style={styles.left}>
          <img
            src="https://cdni.iconscout.com/illustration/premium/thumb/login-access-protection-illustration-svg-download-png-4500319.png"
            alt="signup illustration"
            style={styles.image}
          />
        </div>

        <div style={styles.right}>
          <h1 style={{ ...styles.logo, textTransform: "none" }}>Collab Research</h1>

          <h2 style={styles.title}>create your account</h2>

          <form onSubmit={handleSignup} style={styles.form}>
            <input
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              style={styles.input}
            />
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={styles.input}
            />
            <input
              type="password"
              placeholder="Create a password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={styles.input}
            />
            <input
              type="password"
              placeholder="Confirm your password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              style={styles.input}
            />
            <button type="submit" style={styles.button}>
              sign up
            </button>
          </form>

          <p style={styles.text}>
            already have an account?
            <button
              type="button"
              onClick={onSwitchToSignin}
              style={styles.linkButton}
            >
              sign in
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;

const styles = {
  page: {
    fontFamily: "Inter, system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
    backgroundImage:
      "linear-gradient(to bottom right, #F8FAFC 0%, #E5E7EB 50%, #F3F4F6 100%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "100vh",
    padding: "24px"
  },
  container: {
    display: "flex",
    backgroundColor: "#FFFFFF",
    borderRadius: "16px",
    overflow: "hidden",
    width: "100%",
    maxWidth: "980px",
    minHeight: "620px",
    boxShadow:
      "0 20px 60px rgba(15, 23, 42, 0.18), 0 2px 8px rgba(15, 23, 42, 0.08)"
  },
  left: {
    flex: 1,
    background:
      "linear-gradient(135deg, #4F46E5 0%, #EC4899 40%, #F97316 100%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "32px"
  },
  image: {
    width: "85%",
    height: "auto",
    maxWidth: "420px"
  },
  right: {
    flex: 1,
    padding: "56px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center"
  },
  logo: {
    textAlign: "center",
    marginBottom: "12px",
    fontSize: "2rem",
    color: "#0F172A",
    textTransform: "lowercase",
    letterSpacing: "-0.05em"
  },
  title: {
    textAlign: "center",
    marginBottom: "28px",
    color: "#111827",
    fontSize: "1.35rem",
    textTransform: "lowercase",
    letterSpacing: "-0.03em"
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "14px"
  },
  input: {
    padding: "11px 14px",
    border: "1px solid #D1D5DB",
    borderRadius: "8px",
    fontSize: "0.95rem",
    outline: "none",
    boxShadow: "0 1px 2px rgba(15,23,42,0.04)"
  },
  button: {
    backgroundColor: "#4F46E5",
    color: "#FFFFFF",
    padding: "12px",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "1rem",
    marginTop: "8px",
    fontWeight: 500,
    boxShadow: "0 10px 25px rgba(79,70,229,0.30)"
  },
  text: {
    textAlign: "center",
    marginTop: "22px",
    color: "#6B7280",
    fontSize: "0.9rem",
    textTransform: "lowercase"
  },
  linkButton: {
    background: "none",
    border: "none",
    padding: 0,
    marginLeft: "4px",
    color: "#4F46E5",
    cursor: "pointer",
    fontSize: "0.9rem",
    fontWeight: 500
  }
};
