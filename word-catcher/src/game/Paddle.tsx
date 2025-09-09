import { Box } from "@mui/material";
import { PADDLE_HEIGHT, PADDLE_WIDTH, PADDLE_MARGIN_BOTTOM, GAME_HEIGHT } from "../constants";

type Props = { x: number; areaWidth: number };

export default function Paddle({ x, areaWidth }: Props) {
  const y = GAME_HEIGHT - PADDLE_MARGIN_BOTTOM - PADDLE_HEIGHT;
  return (
    <Box
      sx={{
        position: "absolute",
        left: x,
        top: y,
        width: PADDLE_WIDTH,
        height: PADDLE_HEIGHT,
        bgcolor: "#29b6f6", 
        // bgcolor: "primary.main",
        borderRadius: 999,
        boxShadow: 2,
        zIndex: 2,  
        transition: "transform 20ms linear",
      }}
      // small visual “handle”
      data-area-width={areaWidth}
    />
  );
}
