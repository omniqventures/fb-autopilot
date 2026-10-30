import React from 'react';

export const BrandTemplate = ({
  brandA = "Coca-Cola",
  brandB = "Pepsi",
  text = "Coke fans vs Pepsi fans arguing online for 3 hours. Me: drinking whichever cold can is in the fridge.",
  handle = "@ApexDaily",
  imageSrc
}) => {
  return (
    <div
      style={{
        width: 1080,
        height: 1350,
        backgroundColor: '#121214',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '80px',
        boxSizing: 'border-box',
        overflow: 'hidden',
        fontFamily: "'Montserrat', system-ui, sans-serif"
      }}
    >
      {/* Background Ambience */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'radial-gradient(circle at 50% 25%, #1f1f24 0%, #0d0d0f 100%)',
          pointerEvents: 'none'
        }}
      />

      {/* Top Head-to-Head Header Blocks (Styled Brand Names, No Logos) */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          width: '100%',
          maxWidth: '920px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '20px'
        }}
      >
        {/* Brand A Block */}
        <div
          style={{
            flex: 1,
            backgroundColor: '#1c1c21',
            border: '2px solid #2a2a32',
            borderRadius: '20px',
            padding: '24px 16px',
            textAlign: 'center',
            boxShadow: '0 8px 30px rgba(0,0,0,0.5)'
          }}
        >
          <div style={{ color: '#94a3b8', fontSize: '15px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '6px' }}>
            CORNER A
          </div>
          <div style={{ color: '#ffffff', fontSize: '32px', fontWeight: 900, letterSpacing: '0.04em' }}>
            {brandA.toUpperCase()}
          </div>
        </div>

        {/* VS Badge */}
        <div
          style={{
            width: '64px',
            height: '64px',
            borderRadius: '50%',
            backgroundColor: '#f59e0b',
            color: '#121214',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            fontWeight: 900,
            fontSize: '22px',
            boxShadow: '0 0 20px rgba(245, 158, 11, 0.4)',
            flexShrink: 0
          }}
        >
          VS
        </div>

        {/* Brand B Block */}
        <div
          style={{
            flex: 1,
            backgroundColor: '#1c1c21',
            border: '2px solid #2a2a32',
            borderRadius: '20px',
            padding: '24px 16px',
            textAlign: 'center',
            boxShadow: '0 8px 30px rgba(0,0,0,0.5)'
          }}
        >
          <div style={{ color: '#94a3b8', fontSize: '15px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '6px' }}>
            CORNER B
          </div>
          <div style={{ color: '#ffffff', fontSize: '32px', fontWeight: 900, letterSpacing: '0.04em' }}>
            {brandB.toUpperCase()}
          </div>
        </div>
      </div>

      {/* Middle Card: Clean Generic Item Image */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          width: '100%',
          maxWidth: '920px',
          height: '520px',
          borderRadius: '24px',
          overflow: 'hidden',
          backgroundColor: '#18181b',
          border: '1px solid #27272a',
          boxShadow: '0 16px 40px rgba(0,0,0,0.6)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center'
        }}
      >
        {imageSrc ? (
          <img
            src={imageSrc}
            alt="generic-stock"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'brightness(0.9) contrast(1.05)'
            }}
          />
        ) : (
          <div style={{ color: '#71717a', fontSize: '24px', fontWeight: 600 }}>GENERIC FOOD ITEM</div>
        )}
      </div>

      {/* Bottom Joke Text & Satire Notice */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          width: '100%',
          maxWidth: '920px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '16px',
          backgroundColor: '#18181b',
          border: '1px solid #27272a',
          borderRadius: '20px',
          padding: '32px 36px'
        }}
      >
        <div
          style={{
            color: '#f4f4f5',
            fontSize: '30px',
            fontWeight: 700,
            lineHeight: 1.45,
            textAlign: 'center',
            letterSpacing: '0.01em'
          }}
        >
          "{text}"
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            width: '100%',
            color: '#71717a',
            fontSize: '15px',
            fontWeight: 500,
            borderTop: '1px solid #27272a',
            paddingTop: '14px',
            marginTop: '8px'
          }}
        >
          <span>Satire / Everyday Consumer Humor</span>
          <span style={{ fontWeight: 700, color: '#a1a1aa' }}>{handle}</span>
        </div>
      </div>
    </div>
  );
};

