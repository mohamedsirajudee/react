import { useState, useEffect } from "react"; 
import api from "./api";
import Swal from "sweetalert2"; 

function CreateWorker({ token, goBack, onWorkerCreated, editWorkerData }) {
  const [form, setForm] = useState({
    workerId: "",
    name: "",
    department: "",
    contact: "",
    address: "",
    available: true,
  });

  useEffect(() => {
    if (editWorkerData) {
      setForm({
        workerId: editWorkerData.workerId,
        name: editWorkerData.name,
        department: editWorkerData.department,
        contact: editWorkerData.contact,
        address: editWorkerData.address,
        available: editWorkerData.available,
      });
    }
  }, [editWorkerData]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const submit = async () => {
    try {
      const apiMethod = editWorkerData ? api.put : api.post;
      const apiUrl = editWorkerData ? `workers/${form.workerId}/` : "workers/";

      await apiMethod(apiUrl, form, {
        headers: { Authorization: `Bearer ${token}` },
      });

      Swal.fire(
        "Success",
        editWorkerData ? "Worker updated successfully!" : "Worker created successfully!",
        "success"
      );

    if (onWorkerCreated) onWorkerCreated();

      goBack();
    } catch (err) {
      console.error(err.response?.data || err);

      Swal.fire(
        "Error",
        err.response?.data?.error || "Failed to create/update worker",
        "error"
      );
    }
  };

  return (
    <div className="create-job-container">
      <h2>{editWorkerData ? "Edit Worker" : "Create Worker"}</h2>

      <input
        name="workerId"
        placeholder="Worker ID"
        value={form.workerId}
        onChange={handleChange}
        disabled={!!editWorkerData} 
      />
      <input
        name="name"
        placeholder="Worker Name"
        value={form.name}
        onChange={handleChange}
      />
      <input
        name="department"
        placeholder="Department"
        value={form.department}
        onChange={handleChange}
      />
      <input
        name="contact"
        placeholder="Contact"
        value={form.contact}
        onChange={handleChange}
      />
      <input
        name="address"
        placeholder="Address"
        value={form.address}
        onChange={handleChange}
      />
      <label style={{ display: "block", marginTop: "10px" }}>
        <input
          type="checkbox"
          name="available"
          checked={form.available}
          onChange={handleChange}
        />{" "}
        Available
      </label>

      <button onClick={submit}>
        {editWorkerData ? "Update Worker" : "Create Worker"}
      </button>
      <button onClick={goBack} style={{ marginLeft: "10px" }}>
        Cancel
      </button>
    </div>
  );
}

export default CreateWorker;
    