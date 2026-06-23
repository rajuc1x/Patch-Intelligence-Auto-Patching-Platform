import { DataGrid } from "@mui/x-data-grid";
import { useEffect, useState } from "react";
import api from "../services/api";

export default function Systems() {
  const [systems, setSystems] = useState([]);

  useEffect(() => {
    api.get("/systems").then(res => setSystems(res.data));
  }, []);

  const columns = [
    { field: "hostname", headerName: "Hostname", flex: 1 },
    { field: "os", headerName: "OS", flex: 1 },
    { field: "version", headerName: "Version", flex: 1 },
    { field: "environment", headerName: "Env", flex: 1 }
  ];

  return (
    <DataGrid rows={systems} columns={columns} autoHeight />
  );
}