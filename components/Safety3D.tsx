import React from 'react';

// A lightweight CSS-3D animated element
export const Safety3D: React.FC = () => {
  return (
    <div className="w-full h-32 flex justify-center items-center my-4 overflow-hidden">
      <div className="relative w-16 h-16 preserve-3d animate-spin-slow" style={{ transformStyle: 'preserve-3d', animation: 'spin 6s infinite linear' }}>
        <style>{`
          @keyframes spin {
            0% { transform: rotateX(-15deg) rotateY(0deg); }
            100% { transform: rotateX(-15deg) rotateY(360deg); }
          }
          .face {
            position: absolute;
            width: 64px;
            height: 64px;
            background: rgba(255, 255, 255, 0.9);
            border: 2px solid #3b82f6;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: bold;
            font-size: 10px;
            color: #1e3a8a;
            box-shadow: 0 0 10px rgba(59, 130, 246, 0.2);
            opacity: 0.9;
          }
          .front  { transform: rotateY(0deg) translateZ(32px); }
          .back   { transform: rotateY(180deg) translateZ(32px); }
          .right  { transform: rotateY(90deg) translateZ(32px); }
          .left   { transform: rotateY(-90deg) translateZ(32px); }
          .top    { transform: rotateX(90deg) translateZ(32px); }
          .bottom { transform: rotateX(-90deg) translateZ(32px); }
        `}</style>
        <div className="face front">안전</div>
        <div className="face back">제일</div>
        <div className="face right">Safety</div>
        <div className="face left">First</div>
        <div className="face top">WONIK</div>
        <div className="face bottom">TBM</div>
      </div>
    </div>
  );
};