import { Chip } from "@mui/material";

interface Props {
  connected: boolean;
}

export default function AIStatus({ connected }: Props) {
  return (
    <Chip
      color={connected ? "success" : "warning"}
      label={connected ? "AI Connected" : "Mock Mode"}
      size="small"
    />
  );
}