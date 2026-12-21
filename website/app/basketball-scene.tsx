"use client";

import { useState } from "react";
import "./basketball-scene.css";

type PlayerProps = {
  x: number;
  y: number;
  skin: string;
  hair: string;
  jersey: string;
  number: string;
  pose?: "shooting" | "defending";
  className?: string;
};

function Player({ x, y, skin, hair, jersey, number, pose, className }: PlayerProps) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className={className}>
        <ellipse cx="0" cy="68" rx="33" ry="7" fill="#06281e" opacity=".3" />
        <path d="M-14 40 L-19 62 M13 40 L23 62" fill="none" stroke={skin} strokeWidth="12" strokeLinecap="round" />
        <path d="M-23 64 h12 M20 64 h12" fill="none" stroke="#f8fafc" strokeWidth="8" strokeLinecap="round" />
        {pose !== "defending" && (
          <path d={pose === "shooting" ? "M-24 8 L-39 30" : "M-24 8 L-39 30 M24 8 L38 28"} fill="none" stroke={skin} strokeWidth="10" strokeLinecap="round" />
        )}
        {pose === "shooting" && (
          <path d="M23 9 Q37 -3 39 -33" fill="none" stroke={skin} strokeWidth="10" strokeLinecap="round" />
        )}
        {pose === "defending" && (
          <path d="M-23 8 Q-40 -4 -38 -28 M23 8 Q40 -4 38 -28" fill="none" stroke={skin} strokeWidth="10" strokeLinecap="round" />
        )}
        <path d="M-25 1 Q0 -10 25 1 L22 32 H-22 Z" fill={jersey} stroke="#f8fafc" strokeWidth="2" />
        <path d="M-22 32 H22 L26 48 H3 L0 40 L-3 48 H-26 Z" fill={jersey} stroke="#f8fafc" strokeWidth="2" />
        <text x="0" y="23" textAnchor="middle" fill="#fff" fontSize="18" fontWeight="900">{number}</text>
        <circle cy="-27" r="22" fill={skin} />
        <path d="M-22 -31 Q-24 -53 0 -52 Q22 -53 22 -32 Q11 -42 2 -40 Q-12 -35 -22 -31Z" fill={hair} />
        <circle cx="-7" cy="-26" r="2" fill="#172c25" />
        <circle cx="7" cy="-26" r="2" fill="#172c25" />
        <path d="M-6 -17 Q0 -12 6 -17" fill="none" stroke="#753f36" strokeWidth="2" strokeLinecap="round" />
      </g>
    </g>
  );
}

export function BasketballScene() {
  const [paused, setPaused] = useState(false);

  return (
    <div className="basketball-scene" data-paused={paused}>
      <svg viewBox="0 0 640 420" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="court-bg" x1="0" y1="0" x2="640" y2="420" gradientUnits="userSpaceOnUse">
            <stop stopColor="#205c45" />
            <stop offset="1" stopColor="#103d30" />
          </linearGradient>
          <linearGradient id="court-floor" x1="320" y1="236" x2="320" y2="420" gradientUnits="userSpaceOnUse">
            <stop stopColor="#d6b77c" />
            <stop offset="1" stopColor="#b58a54" />
          </linearGradient>
          <clipPath id="clock-window"><rect x="139" y="24" width="54" height="50" /></clipPath>
        </defs>
        <rect width="640" height="420" rx="24" fill="url(#court-bg)" />
        <circle cx="360" cy="90" r="180" fill="#facc15" opacity=".06" />
        <path d="M0 225 H640 V420 H0 Z" fill="url(#court-floor)" />
        <path d="M0 272 H640 M0 337 H640 M124 225 L65 420 M333 225 L345 420 M533 225 L612 420" stroke="#72552f" strokeOpacity=".2" strokeWidth="2" />
        <path d="M0 389 Q216 290 433 389 M425 245 Q507 222 593 245 M511 225 V420" stroke="#fff9e6" strokeOpacity=".6" strokeWidth="3" />

        <rect x="24" y="23" width="172" height="63" rx="12" fill="#0b291f" stroke="#8bb29b" strokeOpacity=".5" strokeWidth="2" />
        <text x="39" y="49" fill="#b9d1c1" fontSize="11" fontWeight="800" letterSpacing="2">FINAL</text>
        <text x="39" y="66" fill="#b9d1c1" fontSize="11" fontWeight="800" letterSpacing="2">SECONDS</text>
        <g clipPath="url(#clock-window)">
          <g className="basketball-countdown" fill="#facc15" fontSize="43" fontWeight="900" textAnchor="middle" fontFamily="system-ui, sans-serif">
            {Array.from({ length: 11 }, (_, i) => <text key={i} x="166" y={66 + i * 50}>{10 - i}</text>)}
          </g>
        </g>

        <path d="M593 247 V69" stroke="#cbd5e1" strokeWidth="10" strokeLinecap="round" />
        <rect x="537" y="66" width="66" height="83" rx="6" fill="#dbece8" fillOpacity=".85" stroke="#f8fafc" strokeWidth="5" />
        <rect x="552" y="90" width="34" height="29" stroke="#4d7467" strokeWidth="3" />
        <path d="M495 145 H550 L541 181 Q523 194 505 181 Z" fill="#f8fafc" fillOpacity=".2" stroke="#f8fafc" strokeWidth="2" />
        <path d="M502 153 L509 182 M518 153 V187 M535 153 L528 185 M503 164 H542 M506 175 H539" stroke="#f8fafc" strokeOpacity=".8" strokeWidth="2" />
        <ellipse cx="522" cy="146" rx="28" ry="5" fill="#e47736" stroke="#923c1f" strokeWidth="3" />

        <Player x={96} y={260} skin="#a9623b" hair="#30221b" jersey="#15805b" number="3" className="basketball-player-one" />
        <Player x={161} y={215} skin="#ebba89" hair="#4b2d23" jersey="#e2aa26" number="4" pose="defending" className="basketball-player-two" />
        <Player x={232} y={250} skin="#b66f4c" hair="#2b211d" jersey="#15805b" number="7" pose="shooting" className="basketball-shooter" />
        <Player x={328} y={239} skin="#d89c70" hair="#39241b" jersey="#e2aa26" number="8" pose="defending" className="basketball-player-one" />
        <Player x={404} y={273} skin="#855137" hair="#241915" jersey="#15805b" number="5" className="basketball-player-two" />
        <Player x={477} y={239} skin="#e9b18b" hair="#633b26" jersey="#e2aa26" number="2" pose="defending" className="basketball-player-one" />

        <g className="basketball-ball">
          <circle cx="271" cy="211" r="13" fill="#f28b3c" stroke="#803b22" strokeWidth="2" />
          <path d="M258 211 H284 M271 198 V224 M263 201 Q276 211 263 221 M279 201 Q266 211 279 221" stroke="#803b22" strokeWidth="1.5" />
        </g>
        <g className="basketball-celebration">
          <rect x="353" y="26" width="252" height="52" rx="13" fill="#facc15" />
          <text x="479" y="60" fill="#103d30" textAnchor="middle" fontSize="23" fontWeight="900" letterSpacing="1">BUZZER BEATER!</text>
          <path d="M336 30 l-12 -8 M327 48 h-16 M621 35 l12 -8 M624 55 h14" stroke="#facc15" strokeWidth="4" strokeLinecap="round" />
        </g>
      </svg>
      <button
        type="button"
        className="basketball-pause"
        onClick={() => setPaused(!paused)}
        aria-label={`${paused ? "Play" : "Pause"} basketball animation`}
      >
        {paused ? "Play" : "Pause"}
      </button>
    </div>
  );
}
