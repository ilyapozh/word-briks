import { Box, CssBaseline, ThemeProvider } from "@mui/material";
import { useState } from "react";
import { theme } from "./theme";
import Game from "./game/Game";
import RightPanel from "./game/RightPanel";

function App() {
  const [collected, setCollected] = useState<string[]>([]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box
        sx={{
          p: 2,
          display: "flex",
          gap: 2,
          height: "100vh",
          boxSizing: "border-box",
          // border: "1px solid black",
          width: "100vw",
        }}
      >
        <Box sx={{ flex: 1, display: "flex" }}>
          <Game onCollect={(w) => setCollected((prev) => [w, ...prev])} />
        </Box>
        <RightPanel collected={collected} />
      </Box>
    </ThemeProvider>
  );
}

export default App;
