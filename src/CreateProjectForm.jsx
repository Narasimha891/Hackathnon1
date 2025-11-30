import React, { useState, useEffect, useRef } from "react";

const CreateProjectForm = ({ onBackToProjects, onLogout, onHomeClick, onSettingsClick }) => {
  const [title, setTitle] = useState("");
  const [rtype, setRtype] = useState("");
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [description, setDescription] = useState("");
  const [toast, setToast] = useState({ show: false, message: "" });

  
  const [attachment, setAttachment] = useState(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (toast.show) {
      const t = setTimeout(() => setToast({ show: false, message: "" }), 3000);
      return () => clearTimeout(t);
    }
  }, [toast.show]);

  useEffect(() => {
    return () => {
      if (attachment && attachment.url) URL.revokeObjectURL(attachment.url);
    };
  }, [attachment]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !rtype || !start || !end) {
      alert("Please fill all fields");
      return;
    }
    const newProj = {
      id: Date.now(),
      title,
      type: rtype,
      start,
      end,
      description,
      status: "in progress",
      issues: 0,
      attachmentName: attachment ? attachment.file.name : null,
    };
    const existing = JSON.parse(localStorage.getItem("projects") || "[]");
    existing.unshift(newProj);
    localStorage.setItem("projects", JSON.stringify(existing));
    onBackToProjects && onBackToProjects();
  };

  const clearForm = () => {
    setTitle("");
    setRtype("");
    setStart("");
    setEnd("");
    setDescription("");
    if (attachment && attachment.url) URL.revokeObjectURL(attachment.url);
    setAttachment(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleDelete = () => {
    const confirmDelete = window.confirm("Are you sure you want to delete this draft/project?");
    if (!confirmDelete) return;

    const existing = JSON.parse(localStorage.getItem("projects") || "[]");
    let removed = false;
    if (existing.length > 0) {
      const idx = existing.findIndex(
        (p) =>
          p.title === title &&
          (p.type === rtype || p.type === undefined) &&
          p.start === start &&
          p.end === end
      );
      if (idx !== -1) {
        existing.splice(idx, 1);
        localStorage.setItem("projects", JSON.stringify(existing));
        removed = true;
      }
    }

    clearForm();
    setToast({ show: true, message: removed ? "Deleted successfully" : "Draft cleared" });
  };

  const handleFileChange = (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    if (attachment && attachment.url) URL.revokeObjectURL(attachment.url);
    const url = URL.createObjectURL(file);
    setAttachment({ file, url });
  };

  const triggerFileSelect = () => {
    if (fileInputRef.current) fileInputRef.current.click();
  };

  const removeAttachment = () => {
    if (attachment && attachment.url) URL.revokeObjectURL(attachment.url);
    setAttachment(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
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
        {}
        <div style={styles.left}>
          <span role="img" aria-label="bolt" style={styles.logoIcon}>⚡</span>
          <div style={styles.brand}>
            <div style={styles.brandTitle}>synergy dashboard</div>
          </div>
        </div>

        {}
        <div style={styles.right}>
          <div
            style={styles.profile}
            onClick={handleProfileClick}
            onKeyDown={handleProfileKeyDown}
            role={onSettingsClick ? "button" : undefined}
            tabIndex={onSettingsClick ? 0 : undefined}
            title={onSettingsClick ? "Open settings" : undefined}
            aria-label="Profile - open settings"
          >
            <div style={styles.avatar}>G</div>
            <div style={styles.profileText}>
              <div style={styles.profileName}>Guest user</div>
              <div style={styles.profileSubtitle}>KL University</div>
            </div>
          </div>

          <div style={styles.actionPills}>
            <button onClick={onHomeClick} style={{ ...styles.pill, ...styles.homePill }}>home</button>
            <button onClick={onLogout} style={{ ...styles.pill, ...styles.logoutPill }}>logout</button>
          </div>
        </div>
      </header>

      <main style={styles.main}>
        <h2 onClick={onBackToProjects} style={styles.breadcrumb}>
          research / projects → create project
        </h2>

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.row}>
            <input placeholder="Research Title" style={styles.inputLarge} value={title} onChange={(e) => setTitle(e.target.value)} />
            <input placeholder="Research Type" style={styles.input} value={rtype} onChange={(e) => setRtype(e.target.value)} />
            <input type="date" style={styles.inputSmall} value={start} onChange={(e) => setStart(e.target.value)} />
            <input type="date" style={styles.inputSmall} value={end} onChange={(e) => setEnd(e.target.value)} />
          </div>

          <textarea value={description} onChange={(e) => setDescription(e.target.value)}
            rows="4"
            placeholder="Enter research description..."
            style={styles.textarea}
          ></textarea>

          <div style={styles.bottomRow}>
            <div style={styles.roleBox}>
              <label style={styles.label}>Team Members</label>
              {["Yash", "Team lead", "Member"].map((member, i) => (
                <div key={i} style={styles.member}>
                  <input type="checkbox" defaultChecked={i === 0} />
                  <span>{member}</span>
                </div>
              ))}
            </div>

            <div style={styles.buttons}>
              <input
                ref={fileInputRef}
                type="file"
                style={{ display: "none" }}
                onChange={handleFileChange}
              />

              {!attachment ? (
                <button type="button" onClick={triggerFileSelect} style={styles.attachButton}>
                  Upload File
                </button>
              ) : (
                <div style={styles.attachmentPreview}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    {attachment.file.type.startsWith("image/") ? (
                      <img src={attachment.url} alt="preview" style={styles.previewImage} />
                    ) : (
                      <div style={styles.fileIcon}>📄</div>
                    )}

                    <div style={{ textAlign: "left" }}>
                      <div style={{ fontWeight: 600 }}>{attachment.file.name}</div>
                      <div style={{ fontSize: 12, color: "#666" }}>{Math.round(attachment.file.size / 1024)} KB</div>
                    </div>
                  </div>

                  <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                    <button type="button" onClick={removeAttachment} style={styles.removeAttachmentButton}>Remove</button>
                    <button type="button" onClick={triggerFileSelect} style={styles.changeAttachmentButton}>Change</button>
                  </div>
                </div>
              )}

              <div style={styles.actionButtons}>
                <button type="submit" style={styles.createButton}>Create</button>
                <button type="button" onClick={handleDelete} style={styles.deleteButton}>Delete</button>
              </div>
            </div>
          </div>
        </form>
      </main>

      {toast.show && (
        <div style={styles.toast}>{toast.message}</div>
      )}
    </div>
  );
};

export default CreateProjectForm;

const styles = {
  page: { fontFamily: "Inter, Arial, sans-serif", backgroundColor: "#f4f6f9", minHeight: "100vh" },

  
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
  left: {
    display: "flex",
    alignItems: "center",
    gap: 14,
  },
  logoIcon: { fontSize: 20, lineHeight: 1 },
  brand: { display: "flex", flexDirection: "column" },
  brandTitle: { fontWeight: 700, fontSize: 18, textTransform: "lowercase" },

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
    boxShadow: "0 2px 6px rgba(0,0,0,0.06)",
    fontSize: 14,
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
    textTransform: "lowercase",
    boxShadow: "0 1px 2px rgba(0,0,0,0.04)",
  },
  homePill: { background: "#6c757d", color: "#fff" },
  logoutPill: { background: "#e74c3c", color: "#fff" },

  
  main: { padding: "28px 44px" },
  breadcrumb: { fontSize: "1.1em", color: "#7b68ee", cursor: "pointer", marginBottom: 18, textTransform: "lowercase" },

  form: { background: "#fff", borderRadius: 12, padding: 26, boxShadow: "0 4px 10px rgba(0,0,0,0.06)" },
  row: { display: "flex", gap: 15, marginBottom: 18 },
  inputLarge: { flex: 2, padding: 10, border: "1px solid #e6e6e6", borderRadius: 8 },
  input: { flex: 1.2, padding: 10, border: "1px solid #e6e6e6", borderRadius: 8 },
  inputSmall: { flex: 1, padding: 10, border: "1px solid #e6e6e6", borderRadius: 8 },
  textarea: { width: "100%", padding: 12, border: "1px solid #e6e6e6", borderRadius: 8, resize: "vertical", marginBottom: 18 },

  bottomRow: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 30 },
  roleBox: { flex: 1, border: "1px solid #eee", borderRadius: 8, padding: 14, background: "#fafafa" },
  label: { fontWeight: "700", marginBottom: 10, display: "block" },
  member: { display: "flex", alignItems: "center", gap: 10, padding: "5px 0" },

  buttons: { display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 12 },
  attachButton: { background: "#d9f7e5", color: "#28a745", border: "none", borderRadius: 8, padding: "10px 18px", cursor: "pointer", fontWeight: 600 },

  attachmentPreview: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-end",
    gap: 8,
    background: "#fff",
    border: "1px solid #eee",
    padding: 10,
    borderRadius: 8,
    minWidth: 220,
  },
  previewImage: { width: 64, height: 64, objectFit: "cover", borderRadius: 6, border: "1px solid #ddd" },
  fileIcon: { width: 64, height: 64, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 6, border: "1px solid #ddd", fontSize: 28 },
  removeAttachmentButton: { background: "#fff", color: "#dc3545", border: "1px solid #dc3545", borderRadius: 6, padding: "6px 10px", cursor: "pointer", fontSize: 13 },
  changeAttachmentButton: { background: "#007bff", color: "#fff", border: "none", borderRadius: 6, padding: "6px 10px", cursor: "pointer", fontSize: 13 },

  actionButtons: { display: "flex", gap: 10, marginTop: 6 },
  createButton: { background: "#007bff", color: "#fff", border: "none", borderRadius: 8, padding: "10px 22px", cursor: "pointer", fontWeight: 700 },
  deleteButton: { background: "#fff", color: "#dc3545", border: "1px solid #dc3545", borderRadius: 8, padding: "10px 22px", cursor: "pointer", fontWeight: 700 },

  toast: { position: "fixed", right: 20, bottom: 20, background: "#222", color: "#fff", padding: "12px 18px", borderRadius: 8, boxShadow: "0 6px 18px rgba(0,0,0,0.15)", zIndex: 9999 },
};
