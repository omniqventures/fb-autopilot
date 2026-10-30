import React from 'react';

export const MemeTemplate = ({
  topText = "Me opening my fridge for the 14th time expecting new food to magically appear.",
  handle = "@ApexDaily",
  imageSrc
}) => {
  return (
    <div
      style={{
        width: 1080,
        height: 1350,
        backgroundColor: '#0a0d14',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '60px',
        boxSizing: 'border-box',
        overflow: 'hidden',
        fontFamily: "'Inter', -apple-system, sans-serif"
      }}
    >
      {/* Top White Card: Bold Relatable Text */}
      <div
        style={{
          width: '100%',
          maxWidth: '960px',
          backgroundColor: '#ffffff',
          borderRadius: '24px',
          padding: '40px 48px',
          boxSizing: 'border-box',
          boxShadow: '0 12px 36px rgba(0,0,0,0.4)',
          border: '2px solid #e2e8f0',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px'
        }}
      >
        <div style={{ color: '#64748b', fontSize: '16px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
          RELATABLE MOMENT
        </div>
        <div
          style={{
            color: '#0f172a',
            fontSize: '34px',
            fontWeight: 800,
            lineHeight: 1.35,
            letterSpacing: '-0.01em'
          }}
        >
          {topText}
        </div>
      </div>

      {/* Middle/Bottom: Rounded Reaction Photo Frame */}
      <div
        style={{
          width: '100%',
          maxWidth: '960px',
          height: '760px',
          borderRadius: '24px',
          overflow: 'hidden',
          backgroundColor: '#1e293b',
          border: '3px solid #334155',
          boxShadow: '0 16px 48px rgba(0,0,0,0.6)',
          position: 'relative',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center'
        }}
      >
        {imageSrc ? (
          <img
            src={imageSrc}
            alt="reaction"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover'
            }}
          />
        ) : (
          /* High-grade code-drawn funny face reaction */
          <svg width="400" height="400" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <circle cx="100" cy="100" r="80" fill="#facc15" stroke="#ca8a04" strokeWidth="4"/>
            {/* Wide blank eyes */}
            <circle cx="70" cy="85" r="18" fill="#ffffff" stroke="#1e293b" strokeWidth="3"/>
            <circle cx="130" cy="85" r="18" fill="#ffffff" stroke="#1e293b" strokeWidth="3"/>
            <circle cx="74" cy="85" r="8" fill="#0f172a"/>
            <circle cx="126" cy="85" r="8" fill="#0f172a"/>
            {/* Shocked/silent mouth */}
            <ellipse cx="100" cy="140" rx="16" ry="22" fill="#0f172a"/>
          </svg>
        )}
      </div>

      {/* Footer Bar */}
      <div
        style={{
          width: '100%',
          maxWidth: '960px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '0 12px',
          color: '#64748b',
          fontSize: '18px',
          fontWeight: 600
        }}
      >
        <span>DAILY CHUCKLE</span>
        <span style={{ color: '#94a3b8' }}>{handle}</span>
      </div>
    </div>
  );
};

