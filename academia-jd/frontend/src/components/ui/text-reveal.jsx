import { useState } from "react";

export default function TextReveal({
  word = "Cinematic Reveal",
  className = "",
  showReplayButton = true,
  replayLabel = "Replay Animation",
}) {
  const [key, setKey] = useState(0);

  const replay = () => setKey((prev) => prev + 1);

  return (
    <div className={`text-reveal-container ${className}`}>
      <div key={key} className="text-wrapper">
        <h1 className="title" aria-label={word}>
          {word.split("").map((char, i) => (
            <span
              key={`${key}-${i}`}
              className="char"
              style={{ "--index": i }}
            >
              {char === " " ? "\u00A0" : char}
            </span>
          ))}
        </h1>
      </div>

      {showReplayButton && (
        <button className="replay-button" onClick={replay}>
          <span className="btn-text">{replayLabel}</span>
          <div className="btn-shine" />
        </button>
      )}

      <style>{`
        .text-reveal-container {
          --bg-color: #ffffff;
          --text-color: #18181b;
          --btn-bg: #f4f4f5;
          --btn-text: #18181b;
          --btn-border: #e4e4e7;
          --btn-hover: #e4e4e7;
          --shine-color: rgba(0, 0, 0, 0.1);
          --container-border: #e4e4e7;
        }

        @media (prefers-color-scheme: dark) {
          .text-reveal-container {
            --bg-color: #09090b;
            --text-color: #fafafa;
            --btn-bg: #27272a;
            --btn-text: #ffffff;
            --btn-border: #3f3f46;
            --btn-hover: #3f3f46;
            --shine-color: rgba(255, 255, 255, 0.15);
            --container-border: #27272a;
          }
        }

        .dark .text-reveal-container {
          --bg-color: #09090b;
          --text-color: #fafafa;
          --btn-bg: #27272a;
          --btn-text: #ffffff;
          --btn-border: #3f3f46;
          --btn-hover: #3f3f46;
          --shine-color: rgba(255, 255, 255, 0.15);
          --container-border: #27272a;
        }

        .text-reveal-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          position: relative;
        }

        .text-wrapper {
          position: relative;
          z-index: 10;
        }

        .title {
          font-size: 3.5rem;
          font-weight: 800;
          letter-spacing: -0.03em;
          line-height: 1.1;
          margin: 0;
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          color: var(--text-color);
        }

        .char {
          display: inline-block;
          opacity: 0;
          filter: blur(12px);
          transform: translateY(40%) scale(1.1) translateZ(0);
          animation: cinematic-reveal 1s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          animation-delay: calc(0.04s * var(--index));
          will-change: transform, opacity, filter;
        }

        .replay-button {
          margin-top: 2rem;
          position: relative;
          padding: 0.75rem 1.5rem;
          background-color: var(--btn-bg);
          color: var(--btn-text);
          border: 1px solid var(--btn-border);
          border-radius: 9999px;
          font-size: 0.875rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s ease;
          overflow: hidden;
          z-index: 20;
        }

        .replay-button:hover {
          background-color: var(--btn-hover);
          transform: translateY(-1px);
        }

        .btn-shine {
          position: absolute;
          top: 0;
          left: -100%;
          width: 50%;
          height: 100%;
          background: linear-gradient(90deg, transparent, var(--shine-color), transparent);
          transform: skewX(-20deg);
          animation: shine 4s infinite;
          pointer-events: none;
        }

        @keyframes cinematic-reveal {
          0% { opacity: 0; filter: blur(12px); transform: translateY(40%) scale(1.1); }
          50% { opacity: 0.7; filter: blur(4px); }
          100% { opacity: 1; filter: blur(0); transform: translateY(0) scale(1); }
        }

        @keyframes shine {
          0% { left: -100%; }
          20% { left: 200%; }
          100% { left: 200%; }
        }

        @media (prefers-reduced-motion: reduce) {
          .char {
            opacity: 1 !important;
            transform: none !important;
            filter: none !important;
            animation: none !important;
          }
        }
      `}</style>
    </div>
  );
}