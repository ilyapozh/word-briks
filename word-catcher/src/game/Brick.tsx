import { Box, Typography } from "@mui/material";
import {type WordBrick } from "../types";

type Props = { b: WordBrick };

export default function Brick({ b }: Props) {
  return (
    <Box
      sx={{
        position: "absolute",
        left: b.x,
        top: b.y,
        width: b.width,
        height: b.height,
         bgcolor: "#ffeb3b", 
        // bgcolor: "secondary.light",
        color: "secondary.contrastText",
        borderRadius: 2,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: 3,
        px: 1,
         zIndex: 1,
        border: "2px solid rgba(0,0,0,0.15)", // temporary outline
      }}
    >
      <Typography variant="subtitle2" sx={{ userSelect: "none", textAlign: "center" }}>
        {b.word}
      </Typography>
    </Box>
  );
}
