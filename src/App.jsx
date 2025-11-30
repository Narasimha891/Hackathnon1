import React, { useState, useEffect } from "react";
import Signin from "./Signin";
import Signup from "./Signup";
import Dashboard from "./Dashboard";
import ResearchProjects from "./ResearchProjects";
import CreateProjectForm from "./CreateProjectForm";
import Settings from "./Settings";
import Reminders from "./Reminders";
import Performance from "./Performance";
import WorkLogs from "./WorkLogs";

const App = () => {
 
  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("isLoggedIn") === "true"
  );

  const [userName, setUserName] = useState(
    localStorage.getItem("userName") || ""
  );

  const [userUniversity] = useState("KL University");

  const [page, setPage] = useState(() => {
    const savedPage = localStorage.getItem("currentPage");

    if (isLoggedIn) {
      return savedPage &&
        savedPage !== "signin" &&
        savedPage !== "signup"
        ? savedPage
        : "dashboard";
    }

    return "signup";
  });

  useEffect(() => {
    localStorage.setItem("currentPage", page);

    if (window.location.hash !== `#${page}`) {
      window.history.pushState({ page }, "", `#${page}`);
    }
  }, [page]);

  
  useEffect(() => {
    const handlePop = (event) => {
      const newPage = event.state?.page || "signin";
      setPage(newPage);
    };
    window.addEventListener("popstate", handlePop);
    return () => window.removeEventListener("popstate", handlePop);
  }, []);


  const handleLoginSuccess = (name) => {
    setIsLoggedIn(true);
    setUserName(name);

    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("userName", name);

    setPage("dashboard");
  };


  const handleLogout = () => {
    setIsLoggedIn(false);

    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userName");
    localStorage.removeItem("currentPage");

    setPage("signin");
  };

 
  useEffect(() => {
    if (isLoggedIn && (page === "signin" || page === "signup")) {
      setPage("dashboard");
    } else if (!isLoggedIn && !["signin", "signup"].includes(page)) {
      setPage("signin");
    }
  }, [isLoggedIn, page]);

  return (
    <>
      {}
      {page === "signin" && (
        <Signin
          onSwitchToSignup={() => setPage("signup")}
          onLoginSuccess={handleLoginSuccess}
        />
      )}

      {}
      {page === "signup" && (
        <Signup onSwitchToSignin={() => setPage("signin")} />
      )}

      {}
      {page === "dashboard" && (
        <Dashboard
          userName={userName}
          userUniversity={userUniversity}
          onLogout={handleLogout}
          onProjectsClick={() => setPage("projects")}
          onSettingsClick={() => setPage("settings")}
          onRemindersClick={() => setPage("reminders")}
          onPerformanceClick={() => setPage("performance")}
          onWorkLogsClick={() => setPage("worklogs")}
          onHomeClick={() => setPage("dashboard")}
        />
      )}

      {}
      {page === "projects" && (
        <ResearchProjects
          userName={userName}
          userUniversity={userUniversity}
          onHomeClick={() => setPage("dashboard")}
          onLogout={handleLogout}
          onSettingsClick={() => setPage("settings")}
          onNewResearchClick={() => setPage("createproject")}
        />
      )}

      {}
      {page === "createproject" && (
        <CreateProjectForm
          userName={userName}
          userUniversity={userUniversity}
          onHomeClick={() => setPage("dashboard")}
          onLogout={handleLogout}
          onBackToProjects={() => setPage("projects")}
        />
      )}

      {}
      {page === "settings" && (
        <Settings
          userName={userName}
          userUniversity={userUniversity}
          onHomeClick={() => setPage("dashboard")}
          onLogout={handleLogout}
        />
      )}

      {}
      {page === "reminders" && (
        <Reminders
          userName={userName}
          userUniversity={userUniversity}
          onHomeClick={() => setPage("dashboard")}
          onLogout={handleLogout}
          onSettingsClick={() => setPage("settings")}
        />
      )}

      {}
      {page === "performance" && (
        <Performance
          userName={userName}
          userUniversity={userUniversity}
          onHomeClick={() => setPage("dashboard")}
          onLogout={handleLogout}
          onSettingsClick={() => setPage("settings")}
        />
      )}

      {}
      {page === "worklogs" && (
        <WorkLogs
          userName={userName}
          userUniversity={userUniversity}
          onHomeClick={() => setPage("dashboard")}
          onLogout={handleLogout}
          onSettingsClick={() => setPage("settings")}
        />
      )}
    </>
  );
};

export default App;
