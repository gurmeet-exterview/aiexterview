import React from 'react';
function Customprogressbar({ progress }: { progress: number }) {
  const radius = 8;
  const stroke = 2;
  const normalizedRadius = radius;
  const circumference = 2 * Math.PI * normalizedRadius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <svg height="50" width="28">
      <circle
        stroke="#e6e6e6"
        fill="transparent"
        strokeWidth={stroke}
        r={normalizedRadius}
        cx="15"
        cy="26"
      />
      {/* <circle
        stroke="#3182ce"
        fill="transparent"
        strokeWidth={stroke}
        strokeDasharray={circumference + " " + circumference}
        strokeDashoffset={strokeDashoffset}
        strokeLinecap="round"
        r={normalizedRadius}
        cx="15"
        cy="28"
      /> */}
    </svg>
  );
}
export default Customprogressbar;
