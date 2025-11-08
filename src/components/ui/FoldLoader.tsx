// "use client";

// import React from "react";

// export default function WaveLoader() {
//   return (
//     <div className="loader-container">
//       <div className="loader">
//         <div className="loader__bar"></div>
//         <div className="loader__bar"></div>
//         <div className="loader__bar"></div>
//         <div className="loader__bar"></div>
//         <div className="loader__bar"></div>
//         <div className="loader__ball"></div>
//       </div>
//       <div className="loader-text">Shoora Leads...</div>

//       <style jsx>{`
//         .loader-container {
//           display: flex;
//           flex-direction: column;
//           align-items: center;
//           justify-content: center;
//           height: 25vh;
//           background: #000;
//         }

//         /* Base loader */
//         .loader {
//           position: relative;
//           width: 75px;
//           height: 100px;
//         }

//         .loader__bar {
//           position: absolute;
//           bottom: 0;
//           width: 10px;
//           height: 50%;
//           background: #00bfff;
//           border-radius: 2px;
//           transform-origin: center bottom;
//           box-shadow: 1px 1px 0 rgba(0, 0, 0, 0.2);
//         }

//         .loader__bar:nth-child(1) {
//           left: 0px;
//           transform: scale(1, 0.2);
//           animation: barUp1 4s infinite;
//         }

//         .loader__bar:nth-child(2) {
//           left: 15px;
//           transform: scale(1, 0.4);
//           animation: barUp2 4s infinite;
//         }

//         .loader__bar:nth-child(3) {
//           left: 30px;
//           transform: scale(1, 0.6);
//           animation: barUp3 4s infinite;
//         }

//         .loader__bar:nth-child(4) {
//           left: 45px;
//           transform: scale(1, 0.8);
//           animation: barUp4 4s infinite;
//         }

//         .loader__bar:nth-child(5) {
//           left: 60px;
//           transform: scale(1, 1);
//           animation: barUp5 4s infinite;
//         }

//         .loader__ball {
//           position: absolute;
//           bottom: 10px;
//           left: 0;
//           width: 10px;
//           height: 10px;
//           background: #ffb400;
//           border-radius: 50%;
//           animation: ball624 4s infinite;
//         }

//         /* === Text === */
//         .loader-text {
//           margin-top: 1.5rem;
//           font-size: 1rem;
//           font-weight: 500;
//           letter-spacing: 2px;
//           text-transform: uppercase;
//           background: linear-gradient(90deg, #00bfff, #ffb400, #00bfff);
//           -webkit-background-clip: text;
//           -webkit-text-fill-color: transparent;
//           animation: textBlink 2s infinite;
//         }

//         @keyframes textBlink {
//           0%,
//           100% {
//             opacity: 1;
//           }
//           50% {
//             opacity: 0.5;
//           }
//         }

//         /* === Ball animation === */
//         @keyframes ball624 {
//           0% {
//             transform: translate(0, 0);
//           }
//           5% {
//             transform: translate(8px, -14px);
//           }
//           10% {
//             transform: translate(15px, -10px);
//           }
//           17% {
//             transform: translate(23px, -24px);
//           }
//           20% {
//             transform: translate(30px, -20px);
//           }
//           27% {
//             transform: translate(38px, -34px);
//           }
//           30% {
//             transform: translate(45px, -30px);
//           }
//           37% {
//             transform: translate(53px, -44px);
//           }
//           40% {
//             transform: translate(60px, -40px);
//           }
//           50% {
//             transform: translate(60px, 0);
//           }
//           57% {
//             transform: translate(53px, -14px);
//           }
//           60% {
//             transform: translate(45px, -10px);
//           }
//           67% {
//             transform: translate(37px, -24px);
//           }
//           70% {
//             transform: translate(30px, -20px);
//           }
//           77% {
//             transform: translate(22px, -34px);
//           }
//           80% {
//             transform: translate(15px, -30px);
//           }
//           87% {
//             transform: translate(7px, -44px);
//           }
//           90% {
//             transform: translate(0, -40px);
//           }
//           100% {
//             transform: translate(0, 0);
//           }
//         }

//         /* === Bars animation === */
//         @keyframes barUp1 {
//           0%,
//           40% {
//             transform: scale(1, 0.2);
//           }
//           50%,
//           90% {
//             transform: scale(1, 1);
//           }
//           100% {
//             transform: scale(1, 0.2);
//           }
//         }

//         @keyframes barUp2 {
//           0%,
//           40% {
//             transform: scale(1, 0.4);
//           }
//           50%,
//           90% {
//             transform: scale(1, 0.8);
//           }
//           100% {
//             transform: scale(1, 0.4);
//           }
//         }

//         @keyframes barUp3 {
//           0%,
//           100% {
//             transform: scale(1, 0.6);
//           }
//         }

//         @keyframes barUp4 {
//           0%,
//           40% {
//             transform: scale(1, 0.8);
//           }
//           50%,
//           90% {
//             transform: scale(1, 0.4);
//           }
//           100% {
//             transform: scale(1, 0.8);
//           }
//         }

//         @keyframes barUp5 {
//           0%,
//           40% {
//             transform: scale(1, 1);
//           }
//           50%,
//           90% {
//             transform: scale(1, 0.2);
//           }
//           100% {
//             transform: scale(1, 1);
//           }
//         }
//       `}</style>
//     </div>
//   );
// }

"use client";
import React, { useEffect, useState } from "react";

interface FoldingLoaderProps {
  text?: string;
}

const FoldingLoader: React.FC<FoldingLoaderProps> = ({ text = "Loading..." }) => {
  const [isDark, setIsDark] = useState(false);

  // 🎨 Detect theme
  useEffect(() => {
    const checkTheme = () => setIsDark(document.body.classList.contains("dark"));
    checkTheme();
    window.addEventListener("themeChange", checkTheme);
    return () => window.removeEventListener("themeChange", checkTheme);
  }, []);

  // ✅ Theme Styles
  const themeStyles = isDark
    ? {
        bg: "rgba(15,15,20,0.9)",
        text: "#f9fafb",
        glow: "0 0 15px rgba(0,234,255,0.15)",
        gradient: "linear-gradient(90deg, #00eaff, #3b82f6, #8b5cf6)",
        border: "1px solid rgba(255,255,255,0.1)",
      }
    : {
        bg: "rgba(255,255,255,0.95)",
        text: "#111827",
        glow: "0 0 20px rgba(0,100,255,0.1)",
        gradient: "linear-gradient(90deg, #00aaff, #007bff, #8b5cf6)",
        border: "1px solid rgba(0,0,0,0.08)",
      };

  return (
    <>
      <style>{`
        .folding-loader-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          height: 40vh;
          width: 30%;
          background: ${themeStyles.bg};
          backdrop-filter: blur(8px);
          transition: background 0.4s ease;
        }

        .folding-cube {
          width: 60px;
          height: 60px;
          position: relative;
          transform: rotateZ(45deg);
        }

        .cube {
          float: left;
          width: 50%;
          height: 50%;
          position: relative;
          transform: scale(1.1);
        }

        .cube:before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: ${themeStyles.gradient};
          animation: foldCube 2.4s infinite linear both;
          transform-origin: 100% 100%;
          border-radius: 8px;
          box-shadow: ${themeStyles.glow};
        }

        .cube2 { transform: scale(1.1) rotateZ(90deg); }
        .cube3 { transform: scale(1.1) rotateZ(180deg); }
        .cube4 { transform: scale(1.1) rotateZ(270deg); }

        .cube2:before { animation-delay: 0.3s; }
        .cube3:before { animation-delay: 0.6s; }
        .cube4:before { animation-delay: 0.9s; }

        @keyframes foldCube {
          0%, 10% {
            transform: perspective(140px) rotateX(-180deg);
            opacity: 0;
          }
          25%, 75% {
            transform: perspective(140px) rotateX(0deg);
            opacity: 1;
          }
          90%, 100% {
            transform: perspective(140px) rotateY(180deg);
            opacity: 0;
          }
        }

        .loader-text {
          margin-top: 1.2rem;
          font-size: 1.1rem;
          font-weight: 500;
          letter-spacing: 0.5px;
          color: ${themeStyles.text};
          transition: color 0.3s ease;
        }
      `}</style>

      <div className="folding-loader-container">
        <div className="folding-cube">
          <div className="cube cube1"></div>
          <div className="cube cube2"></div>
          <div className="cube cube4"></div>
          <div className="cube cube3"></div>
        </div>
        <p className="loader-text">{text}</p>
      </div>
    </>
  );
};

export default FoldingLoader;
