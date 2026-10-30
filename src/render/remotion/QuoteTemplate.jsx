import React from 'react';

export const QuoteTemplate = ({
  text = "Discipline will carry you when motivation leaves.",
  handle = "@ApexDaily",
  imageSrc
}) => {
  return (
    <div
      style={{
        width: 1080,
        height: 1350,
        backgroundColor: '#0d0f12',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '80px',
        boxSizing: 'border-box',
        overflow: 'hidden',
        fontFamily: "'Inter', system-ui, -apple-system, sans-serif"
      }}
    >
      {/* Background Photo */}
      {imageSrc && (
        <img
          src={imageSrc}
          alt="background"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'brightness(0.42) contrast(1.15) grayscale(25%)'
          }}
        />
      )}

      {/* Dark Vignette & Atmospheric Gradients */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'radial-gradient(circle at center, rgba(13, 15, 18, 0.45) 0%, rgba(7, 8, 10, 0.88) 100%)',
          pointerEvents: 'none'
        }}
      />

      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'linear-gradient(180deg, rgba(10, 12, 16, 0.6) 0%, rgba(10, 12, 16, 0.2) 40%, rgba(10, 12, 16, 0.85) 100%)',
          pointerEvents: 'none'
        }}
      />

      {/* Motivational Line (Thin, Centered, Negative Space, Max 3 Lines) */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          maxWidth: '920px',
          textAlign: 'center',
          color: '#ffffff',
          fontSize: '44px',
          fontWeight: 300,
          lineHeight: 1.5,
          letterSpacing: '0.04em',
          textShadow: '0 4px 24px rgba(0,0,0,0.85)',
          padding: '0 40px'
        }}
      >
        "{text}"
      </div>

      {/* Consistent Handle at Bottom */}
      <div
        style={{
          position: 'absolute',
          bottom: 80,
          zIndex: 10,
          color: '#94a3b8',
          fontSize: '22px',
          fontWeight: 400,
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          opacity: 0.75
        }}
      >
        {handle}
      </div>
    </div>
  );
};

