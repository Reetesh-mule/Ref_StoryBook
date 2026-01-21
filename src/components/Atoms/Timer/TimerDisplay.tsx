
export interface TimerDisplayProps{
    time? : string;
    timerDisplayStyle? : object;
}

const TimerDisplay: React.FC<TimerDisplayProps> = ({ time, timerDisplayStyle }) => {
  return (
    <div style={{ fontWeight: 600, ...timerDisplayStyle }}>
      {time}
    </div>
  );
};

export default TimerDisplay;
