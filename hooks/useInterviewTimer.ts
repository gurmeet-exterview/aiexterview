import { useStopwatch } from 'react-timer-hook';
import React, { useEffect } from 'react';

export function useInterviewTimer() {
  const { seconds, minutes, hours, start, pause, isRunning } = useStopwatch();
  const [duration, setDuration] = React.useState('00:00:00');

  useEffect(() => {
    if (isRunning) {
      setDuration(
        `${String(hours).padStart(2,'0')}:${String(minutes).padStart(2,'0')}:${String(seconds).padStart(2,'0')}`
      );
    }
  }, [seconds]);

  return { duration, startTimer: start, pauseTimer: pause, isRunning };
}
