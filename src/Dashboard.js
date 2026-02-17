import { useEffect, useState, useCallback, useRef } from "react";
import api from "./api";
import Swal from "sweetalert2";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUserCircle } from "@fortawesome/free-solid-svg-icons";
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

function Dashboard({
  token,
  logout,
  goCreateJob,
  goCreateWorker,
  goEditJob,
  goEditWorker,
  goJobDetails,
  reload,
}) {
  const [data, setData] = useState({
    active_tasks: 0,
    pending_tasks: 0,
    available_workers: 0,
  });

  const [username, setUsername] = useState("Loading...");
  const [avatar, setAvatar] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [workers, setWorkers] = useState([]);

  const pdfRef = useRef(); // Ref for capturing the content to PDF

  /* ================= FETCH DASHBOARD ================= */
  const fetchDashboardData = useCallback(async () => {
    try {
      const [dashboardRes, meRes] = await Promise.all([
        api.get("dashboard/", {
          headers: { Authorization: `Bearer ${token}` },
        }),
        api.get("me/", {
          headers: { Authorization: `Bearer ${token}` },
        }),
      ]);

      setData(dashboardRes.data);
      setUsername(meRes.data.username || "User");
      setAvatar(meRes.data.profile_picture || null);
    } catch (err) {
      console.error("Dashboard fetch error:", err);
    }
  }, [token]);

  const fetchJobs = useCallback(async () => {
    try {
      const res = await api.get("jobs/", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setJobs(res.data || []);
    } catch (err) {
      console.error("Jobs fetch error:", err);
      setJobs([]);
    }
  }, [token]);

  const fetchWorkers = useCallback(async () => {
    try {
      const res = await api.get("workers/", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setWorkers(res.data || []);
    } catch (err) {
      console.error("Workers fetch error:", err);
      setWorkers([]);
    }
  }, [token]);

  useEffect(() => {
    fetchDashboardData();
    fetchJobs();
    fetchWorkers();
  }, [fetchDashboardData, fetchJobs, fetchWorkers, reload]);

  /* ================= DELETE JOB ================= */
  const deleteJob = async (jobId) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "This job will be permanently deleted!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
    });

    if (!result.isConfirmed) return;

    try {
      await api.delete(`delete-job/${jobId}/`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      Swal.fire("Deleted!", "Job has been deleted.", "success");
      fetchJobs();
      fetchDashboardData();
    } catch {
      Swal.fire("Error", "Failed to delete job", "error");
    }
  };

  const deleteWorker = async (workerId) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "This worker will be permanently deleted!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
    });

    if (!result.isConfirmed) return;

    try {
      await api.delete(`delete-worker/${workerId}/`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      Swal.fire("Deleted!", "Worker has been deleted.", "success");
      fetchWorkers();
      fetchDashboardData();
    } catch {
      Swal.fire("Error", "Failed to delete worker", "error");
    }
  };

  /* ================= GRAPH DATA ================= */
  const tasksOverview = [
    { name: "Active", value: data.active_tasks },
    { name: "Pending", value: data.pending_tasks },
  ];

  const workerAvailability = [
    { name: "Available", value: data.available_workers },
    {
      name: "Busy",
      value: Math.max(workers.length - data.available_workers, 0),
    },
  ];

  const departmentData = Object.values(
    jobs.reduce((acc, job) => {
      if (!acc[job.department]) {
        acc[job.department] = { name: job.department, value: 0 };
      }
      acc[job.department].value += 1;
      return acc;
    }, {})
  );

  /* ================= EXPORT TO PDF ================= */
  const exportToPDF = async () => {
    const element = pdfRef.current;
    const canvas = await html2canvas(element, { scale: 2 });

    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "mm", "a4");

    const imgWidth = 210;
    const pageHeight = 295;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    let heightLeft = imgHeight;
    let position = 0;

    pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
    heightLeft -= pageHeight;

    while (heightLeft > 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
    }

    pdf.save("dashboard.pdf");
  };

  return (
    <>
      <div className="navbar">
        <h3>Dispatch Application</h3>
         <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
          {avatar ? (
            <img
              src={avatar}
              alt="avatar"
              style={{ width: 40, height: 40, borderRadius: "50%" }}
            />
          ) : (
            <FontAwesomeIcon icon={faUserCircle} size="2x" />
          )}
          <span>{username}</span>

          <button onClick={goCreateJob}>Create Job</button>
          <button onClick={goCreateWorker}>Create Worker</button>
          <button onClick={logout}>Logout</button>
          <button onClick={exportToPDF}>Export PDF</button>
        </div>
      </div>

      <div className="page" ref={pdfRef}>
        {/* ================= STATS ================= */}
        <div className="stats">
          <div className="card">
            <h4>Active Tasks</h4>
            <p>{data.active_tasks}</p>
          </div>
          <div className="card">
            <h4>Pending Tasks</h4>
            <p>{data.pending_tasks}</p>
          </div>
          <div className="card">
            <h4>Available Workers</h4>
            <p>{data.available_workers}</p>
          </div>
        </div>

        {/* ================= GRAPHS ================= */}
        <h2 style={{ marginTop: 40 }}>Dashboard Analytics</h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: 20,
            marginBottom: 40,
          }}
        >
          <div className="card">
            <h4 style={{ textAlign: "center" }}>Tasks Overview</h4>
            <div style={{ width: "100%", height: 250 }}>
              <ResponsiveContainer>
                <BarChart data={tasksOverview}>
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="value" fill="#4e73df" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="card">
            <h4 style={{ textAlign: "center" }}>Worker Availability</h4>
            <div style={{ width: "100%", height: 250 }}>
              <ResponsiveContainer>
                <PieChart>
                  <Pie
                    data={workerAvailability}
                    dataKey="value"
                    outerRadius={90}
                    label
                  >
                    <Cell fill="#1cc88a" />
                    <Cell fill="#e74a3b" />
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="card">
            <h4 style={{ textAlign: "center" }}>Tasks by Department</h4>
            <div style={{ width: "100%", height: 250 }}>
              <ResponsiveContainer>
                <BarChart data={departmentData}>
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="value" fill="#36b9cc" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* ================= JOBS TABLE ================= */}
        <h2>Tasks</h2>
        {jobs.length === 0 ? (
          <p>No jobs found</p>
        ) : (
          <table border="1" cellPadding="8" width="100%">
            <thead>
              <tr>
                <th>Job ID</th>
                <th>Job Name</th>
                <th>Department</th>
                <th>Worker</th>
                <th>Priority</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {jobs.map((job) => (
                <tr key={job.job_id}>
                  <td>
                    <button
                      style={{
                        background: "none",
                        border: "none",
                        color: "blue",
                        cursor: "pointer",
                      }}
                      onClick={() => goJobDetails(job)}
                    >
                      {job.job_id}
                    </button>
                  </td>
                  <td>{job.title}</td>
                  <td>{job.department}</td>
                  <td>{job.worker ? job.worker.name : "Not assigned"}</td>
                  <td>{job.priority}</td>
                  <td>{job.status}</td>
                  <td>
                    <button onClick={() => goEditJob(job)}>Edit</button>
                    <button
                      onClick={() => deleteJob(job.job_id)}
                      style={{ marginLeft: 5 }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {/* ================= WORKERS TABLE ================= */}
        <h2>Workers</h2>
        {workers.length === 0 ? (
          <p>No workers found</p>
        ) : (
          <table border="1" cellPadding="8" width="100%">
            <thead>
              <tr>
                <th>Worker ID</th>
                <th>Name</th>
                <th>Department</th>
                <th>Contact</th>
                <th>Address</th>
                <th>Available</th>
                <th>Active Tasks</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {workers.map((worker) => (
                <tr key={worker.workerId}>
                  <td>{worker.workerId}</td>
                  <td>{worker.name}</td>
                  <td>{worker.department}</td>
                  <td>{worker.contact}</td>
                  <td>{worker.address}</td>
                  <td>{worker.available ? "Yes" : "No"}</td>
                  <td>
                    {worker.active_tasks?.length > 0
                      ? worker.active_tasks.length
                      : "No active task"}
                  </td>
                  <td>
                    <button onClick={() => goEditWorker(worker)}>Edit</button>
                    <button
                      onClick={() => deleteWorker(worker.workerId)}
                      style={{ marginLeft: 5 }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
}

export default Dashboard;