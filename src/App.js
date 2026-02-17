import { useState, useEffect } from "react";
import Signup from "./Signup";
import Login from "./Login";
import ResetPassword from "./ResetPassword"; 
import Dashboard from "./Dashboard";
import CreateJob from "./CreateJob";
import JobDetails from "./JobDetails";
import CreateWorker from "./CreateWorker";

function App() {
  const [page, setPage] = useState("signup");
  const [token, setToken] = useState(null);
  const [reloadDashboard, setReloadDashboard] = useState(false);
  const [editJobData, setEditJobData] = useState(null);
  const [selectedJob, setSelectedJob] = useState(null);
  const [editWorkerData, setEditWorkerData] = useState(null);

  // Load token on refresh
  useEffect(() => {
    const savedToken = localStorage.getItem("token");
    if (savedToken) {
      setToken(savedToken);
      setPage("dashboard");
    }
  }, []);

  // Persist token
  useEffect(() => {
    if (token) localStorage.setItem("token", token);
    else localStorage.removeItem("token");
  }, [token]);

  const logout = () => {
    setToken(null);
    setPage("login");
  };

  /* ================= AUTH SCREENS ================= */
  if (!token) {

    if (page === "signup") {
      return <Signup goToLogin={() => setPage("login")} />;
    }

    // ✅ RESET PASSWORD PAGE
    if (page === "reset") {
      return <ResetPassword setPage={setPage} />;
    }

    // LOGIN (default)
    return (
      <Login
        goToSignup={() => setPage("signup")}
        goToForgot={() => setPage("reset")}  // ✅ FIXED HERE
        setToken={setToken}
        setPage={setPage}
      />
    );
  }

  /* ================= CREATE / EDIT WORKER ================= */
  if (page === "create-worker") {
    return (
      <CreateWorker
        token={token}
        editWorkerData={editWorkerData}
        goBack={() => {
          setPage("dashboard");
          setReloadDashboard(prev => !prev);
        }}
      />
    );
  }

  /* ================= CREATE / EDIT JOB ================= */
  if (page === "create-job" || page === "edit-job") {
    return (
      <CreateJob
        token={token}
        editJobData={editJobData}
        setEditJobData={setEditJobData}
        goBack={() => {
          setPage("dashboard");
          setReloadDashboard(prev => !prev);
        }}
      />
    );
  }

  /* ================= JOB DETAILS ================= */
  if (page === "job-details" && selectedJob) {
    return (
      <JobDetails
        token={token}
        job={selectedJob}
        goBack={() => setPage("dashboard")}
        goEditJob={(job) => {
          setEditJobData(job);
          setPage("edit-job");
        }}
      />
    );
  }

  /* ================= DASHBOARD ================= */
  return (
    <Dashboard
      token={token}
      logout={logout}
      reload={reloadDashboard}
      goCreateJob={() => {
        setEditJobData(null);
        setPage("create-job");
      }}
      goEditJob={(job) => {
        setEditJobData(job);
        setPage("edit-job");
      }}
      goJobDetails={(job) => {
        setSelectedJob(job);
        setPage("job-details");
      }}
      goCreateWorker={() => {
        setEditWorkerData(null);
        setPage("create-worker");
      }}
      goEditWorker={(worker) => {
        setEditWorkerData(worker);
        setPage("create-worker");
      }}
    />
  );
}

export default App;
