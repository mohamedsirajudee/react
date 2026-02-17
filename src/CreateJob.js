import { useState, useEffect } from "react";
import api from "./api";
import Swal from "sweetalert2";   
import "./App.css";

function CreateJob({ token, goBack, editJobData, setEditJobData }) {
  const [workers, setWorkers] = useState([]);
  const [form, setForm] = useState({
    job_id: "",
    title: "",
    department: "",
    priority: "medium",
    status: "pending",
    worker: "",
    start_time: "",
    end_time: "",
  });

  useEffect(() => {
    api
      .get("workers/", { headers: { Authorization: `Bearer ${token}` } })
      .then((res) => {
        setWorkers(res.data.filter((w) => w.available));
      })
      .catch((err) => {
        console.error("Worker fetch error:", err);
      });
  }, [token]);

  useEffect(() => {
    if (editJobData) {
      const toDateTimeLocal = (iso) => {
        if (!iso) return "";
        const date = new Date(iso);
        const offset = date.getTimezoneOffset() * 60000;
        return new Date(date.getTime() - offset)
          .toISOString()
          .slice(0, 16);
      };

      setForm({
        job_id: editJobData.job_id,
        title: editJobData.title,
        department: editJobData.department,
        priority: editJobData.priority,
        status: editJobData.status,
        worker: editJobData.worker?.id || "",
        start_time: toDateTimeLocal(editJobData.start_time),
        end_time: toDateTimeLocal(editJobData.end_time),
      });
    }
  }, [editJobData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const submit = async () => {
    try {
      const payload = {
        title: form.title,
        department: form.department,
        priority: form.priority,
        status: form.status,
        worker: form.worker || null,
        start_time: new Date(form.start_time).toISOString(),
        end_time: new Date(form.end_time).toISOString(),
      };

      if (!form.job_id || !form.title || !form.department || !form.start_time || !form.end_time) {
        alert("Please fill in all required fields.");
        return;
      }

      if (editJobData) {
        await api.put(`update-job/${form.job_id}/`, payload, {
          headers: { Authorization: `Bearer ${token}` },
        });
        Swal.fire("Success", "Job updated successfully!", "success"); 
        setEditJobData(null);
      } else {
        await api.post(
          "create-job/",
          { ...payload, job_id: form.job_id },
          { headers: { Authorization: `Bearer ${token}` } }
        );
        Swal.fire("Success", "Job created successfully!", "success"); 
      }

      goBack();
    } catch (err) {
      console.error(err.response?.data || err);
      Swal.fire("Error", "Failed to save job", "error"); 
    }
  };

  const cancel = () => {
    setEditJobData(null);
    goBack();
  };

  return (
    <div className="create-job-container">
      <h2>{editJobData ? "Edit Job" : "Create Job"}</h2>

      <input
        name="job_id"
        placeholder="Job ID"
        value={form.job_id}
        onChange={handleChange}
        disabled={!!editJobData}
      />
      <input
        name="title"
        placeholder="Job Name"
        value={form.title}
        onChange={handleChange}
      />
      <input
        name="department"
        placeholder="Department"
        value={form.department}
        onChange={handleChange}
      />
      <select name="priority" value={form.priority} onChange={handleChange}>
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>
      <select name="status" value={form.status} onChange={handleChange}>
        <option value="pending">Pending</option>
        <option value="active">Active</option>
      </select>
      <select name="worker" value={form.worker} onChange={handleChange}>
        <option value="">-- Assign Worker --</option>
        {workers.map((w) => (
          <option key={w.workerId} value={w.id}>
            {w.name} ({w.department})
          </option>
        ))}
      </select>
      <input
        type="datetime-local"
        name="start_time"
        value={form.start_time}
        onChange={handleChange}
      />
      <input
        type="datetime-local"
        name="end_time"
        value={form.end_time}
        onChange={handleChange}
      />

      <button onClick={submit}>
        {editJobData ? "Update Job" : "Save Job"}
      </button>
      <button onClick={cancel} style={{ marginLeft: "10px" }}>
        Cancel
      </button>
    </div>
  );
}

export default CreateJob;
