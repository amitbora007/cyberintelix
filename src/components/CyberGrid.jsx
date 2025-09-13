import React from 'react';

const CyberGrid = () => {
  return (
    <>
      <div className="cyber-grid"></div>
      <div className="particles">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 6}s`,
              animationDuration: `${6 + Math.random() * 4}s`
            }}
          />
        ))}
      </div>
    </>
  );
};

export default CyberGrid;
