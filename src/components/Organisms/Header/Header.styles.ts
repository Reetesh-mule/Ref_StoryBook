import { styled, AppBar } from "@mui/material";

export const StyledAppBar = styled(AppBar)<{ bg: string }>(({ bg }) => ({
  backgroundColor: bg,
  
}));
