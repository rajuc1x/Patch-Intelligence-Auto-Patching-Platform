import { Button } from "@mui/material";
import api from "../services/api";
import { useEffect, useState } from "react";

export default function Approvals() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    api.get("/approvals").then(res => setJobs(res.data));
  }, []);

  const approve = async (jobId: string) => {
    await api.post(`/approvals/${jobId}`);
    alert("Approved");
  };

  return (
    <>
      {jobs.map(j => (
        <div key={j.id}>
          {j.patch} – {j.system}
          <Button onClick={() => approve(j.id)}>Approve</Button>
        </div>
      ))}
    </>
  );
}