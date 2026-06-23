import { useEffect, useState } from "react";
import api from "../services/api";
import PatchTable from "../components/PatchTable";

export default function Patches() {
  const [patches, setPatches] = useState([]);

  useEffect(() => {
    api.get("/patches").then(res => setPatches(res.data));
  }, []);

  const schedulePatch = async (patchId: string) => {
    await api.post("/patch/schedule", { patchId });
    alert("Patch sent for approval");
  };

  return (
    <PatchTable patches={patches} onSchedule={schedulePatch} />
  );
}