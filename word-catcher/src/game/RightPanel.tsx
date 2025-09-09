import { Box, Divider, List, ListItem, ListItemText, Typography } from "@mui/material";

type Props = { collected: string[] };

export default function RightPanel({ collected }: Props) {
  return (
    <Box sx={{ width: 280, bgcolor: "background.paper", borderLeft: 1, borderColor: "divider" }}>
      <Box sx={{ p: 2 }}>
        <Typography variant="h6">Collected</Typography>
        <Typography variant="body2" color="text.secondary">
          Catch bricks to collect words.
        </Typography>
      </Box>
      <Divider />
      <List dense sx={{ maxHeight: 560, overflowY: "auto" }}>
        {collected.map((w, idx) => (
          <ListItem key={`${w}-${idx}`} divider>
            <ListItemText primary={w} />
          </ListItem>
        ))}
        {collected.length === 0 && (
          <Box sx={{ p: 2 }}>
            <Typography variant="body2" color="text.secondary">
              No words yet — move the paddle with your mouse!
            </Typography>
          </Box>
        )}
      </List>
    </Box>
  );
}
