import { useState } from "react";
import api from "./api";

function AddJob({ token, onJobAdded }) {
  const [title, setTitle] = useState("");

  const addJob = async () => {
    await api.post(
      "jobs/",
      { title },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    setTitle("");
    onJobAdded();
  };

  return (
    <div className="card">
      <h3>Add Job</h3>
      <input
        placeholder="Job title"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />
      <button onClick={addJob}>Add</button>
    </div>
  );
}

export default AddJob;
