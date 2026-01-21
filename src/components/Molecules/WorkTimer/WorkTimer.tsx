import { useEffect, useRef, useState } from "react";
import TimerDisplay from "../../Atoms/Timer/TimerDisplay";
import { Box } from "@mui/material";
import Button from "../../Atoms/Button/Button";


export interface WorkTimerProps {
  isCheckedIn: boolean;
  onCheckIn?: () => void;
  onCheckOut?: () => void;
}


const formatTime = (seconds: number) => {
  const h = String(Math.floor(seconds / 3600)).padStart(2, "0");
  const m = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
  const s = String(seconds % 60).padStart(2, "0");
  return `${h}:${m}:${s}`;
};

const WorkTimer: React.FC<WorkTimerProps> = ({
  isCheckedIn,
  onCheckIn,
  onCheckOut,
}) => {
  const [seconds, setSeconds] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isCheckedIn) {
      intervalRef.current = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isCheckedIn]);

  return (
    <Box display="flex" alignItems="center" gap={1}>
      <TimerDisplay 
        time={formatTime(seconds)}
        timerDisplayStyle={{
            backgroundColor : "#f1f3f5",
            color :"#1d3557",
            padding : "7px 15px",
            borderRadius : "8px",
            fontSize : "15px",
            fontWeight :"bold"
        }} 
    />
        <Box sx={{display :"flex", alignItems : "center"}}>
            <Button 
                label="Checkin" 
                onClick={onCheckIn} 
                buttonStyle={{
                  marginLeft: "0px",
                  padding: "5px 15px",
                  border : "1px solid  rgba(23, 75, 128, 0.5)",
                  backgroundColor: "transparent",
                  color: "white",
                  borderRadius: "4x",
                  borderTopRightRadius : "none",
                  borderBottomRightRadius : "none",
                  transition: "background-color 0.3s ease-in-out, color 0.3s ease-in-out",
                  "&:hover": {
                      backgroundColor: "#1976d2",
                      color: "white",
                 },
                }}/>
            <Button 
                label="Checkout" 
                onClick={onCheckOut}
                buttonStyle={{
                  marginLeft: "0px",
                  padding: "5px 15px",
                  border : "1px solid rgba(23, 75, 128, 0.5)",
                  backgroundColor: "transparent",
                  color: "black",
                  borderRadius: "4px",
                  borderTopLeftRadius : "none",
                  borderBottomLeftRadius : "none",
                  transition: "background-color 0.3s ease-in-out, color 0.3s ease-in-out",
                  "&:hover": {
                      backgroundColor: "#1976d2",
                      color: "white",
                 },
                }}/>
        </Box>
    </Box>
  );
};

export default WorkTimer;
