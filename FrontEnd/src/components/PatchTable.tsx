/** @jsx React.createElement */
import * as React from "react";
import { Button, Chip } from "@mui/material";

type Patch = {
  id: string | number;
  title: string;
  severity: string;
  aiPriority: "HIGH" | "MEDIUM" | "LOW" | string;
};

interface PatchTableProps {
  patches: Patch[];
  onSchedule: (id: Patch["id"]) => void;
}

const PatchTable: React.FC<PatchTableProps> = ({ patches, onSchedule }: PatchTableProps) => {
  return (
    <table width="100%">
      <thead>
        <tr>
          <th>Patch</th>
          <th>Severity</th>
          <th>AI Priority</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {patches.map((p: Patch) => (
          <tr key={p.id}>
            <td>{p.title}</td>
            <td>{p.severity}</td>
            <td>
              <Chip
                label={p.aiPriority}
                color={p.aiPriority === "HIGH" ? "error" : "warning"}
              />
            </td>
            <td>
              <Button onClick={() => onSchedule(p.id)}>
                One-Click Schedule
              </Button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default PatchTable;
