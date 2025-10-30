import { useState } from "react";

function DemoToDoList() {
  const [task, setTask] = useState("");
  const [jobs, setJobs] = useState(() => {
    const getLocal = JSON.parse(localStorage.getItem("task"));

    return getLocal ?? [];
  });
  const handleAdd = () => {
    setJobs((prev) => {
      const newJobs = [...prev, task];
      const jsonJobs = JSON.stringify(newJobs);
      localStorage.setItem("task", jsonJobs);

      return newJobs;
    });
    setTask("");
  };
  const handleRemove = (job) => {
    setJobs((prev) => {
      const deletedJob = prev.filter((t) => t !== job);
      const updateLocal = JSON.stringify(deletedJob);
      localStorage.setItem("task", updateLocal);
      return deletedJob;
    });
  };
  return (
    <div style={{ padding: "32px" }}>
      <input value={task} onChange={(e) => setTask(e.target.value)} />
      <button onClick={handleAdd}>add</button>
      <ul>
        {jobs.map((job, index) => (
          <li key={index}>
            {job}
            <button onClick={() => handleRemove(job)}>Xóa</button>
            <button onClick={() => handleRemove(job)}>Sửa</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
export default DemoToDoList;
