import React from 'react';

export const FactTemplate = ({
  text = "HONEY FOUND IN ANCIENT TOMBS IS STILL EDIBLE AFTER 3,000 YEARS.",
  keyPhrase = "HONEY NEVER SPOILS",
  source = "Smithsonian Magazine",
  handle = "@ApexDaily",
  imageSrc
}) => {
  // Highlight keyphrase if present in text
  const uppercaseText = text.toUpperCase();
  const upperKey = (keyPhrase || '').toUpperCase();

  let renderedText = uppercaseText;
  let before = uppercaseText;
  let highlight = "";
  let after = "";

  if (upperKey && uppercaseText.includes(upperKey)) {
    const idx = uppercaseText.indexOf(upperKey);
    before = uppercaseText.substring(0, idx);
    highlight = upperKey;
    after = uppercaseText.substring(idx + upperKey.length);
  }

  return (
    <div
      style={{
        width: 1080,
        height: 1350,
        backgroundColor: '#090c10',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '80px',
        boxSizing: 'border-box',
        overflow: 'hidden',
        fontFamily: "'Montserrat', sans-serif"
      }}
    >
      {/* Background Subject Photo */}
      {imageSrc && (
        <img
          src={imageSrc}
          alt="fact-subject"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'brightness(0.38) contrast(1.1)'
          }}
        />
      )}

      {/* Atmospheric Vignette & Gradient */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'linear-gradient(180deg, rgba(9,12,16,0.3) 0%, rgba(9,12,16,0.5) 45%, rgba(9,12,16,0.95) 85%, #090c10 100%)',
          pointerEvents: 'none'
        }}
      />

      {/* Header Tag */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          background: 'rgba(255, 255, 255, 0.08)',
          backdropFilter: 'blur(10px)',
          padding: '10px 24px',
          borderRadius: '999px',
          border: '1px solid rgba(255, 255, 255, 0.15)'
        }}
      >
        <span style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: '#ffde59' }} />
        <span style={{ color: '#f8fafc', fontSize: '18px', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase' }}>
          DID YOU KNOW?
        </span>
      </div>

      {/* Circular Zoom Inset (Magnified crop of the same photo) */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          width: '420px',
          height: '420px',
          borderRadius: '50%',
          overflow: 'hidden',
          border: '5px solid #38bdf8',
          boxShadow: '0 12px 48px rgba(0,0,0,0.8), 0 0 32px rgba(56, 189, 248, 0.35)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: '#0f172a'
        }}
      >
        {imageSrc ? (
          <img
            src={imageSrc}
            alt="zoom-inset"
            style={{
              position: 'absolute',
              width: '240%',
              height: '240%',
              objectFit: 'cover',
              transform: 'scale(1.85)',
              filter: 'brightness(1.15) contrast(1.2)'
            }}
          />
        ) : (
          <div style={{ color: '#38bdf8', fontSize: '20px', fontWeight: 800 }}>DETAILED INSET</div>
        )}
        <div
          style={{
            position: 'absolute',
            bottom: '24px',
            background: 'rgba(9, 12, 16, 0.85)',
            padding: '6px 16px',
            borderRadius: '999px',
            color: '#38bdf8',
            fontSize: '14px',
            fontWeight: 800,
            letterSpacing: '0.1em'
          }}
        >
          2.0X MACRO ZOOM
        </div>
      </div>

      {/* Bottom Text Area: Bold White Uppercase with Key Phrase Highlighted Yellow */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          maxWidth: '920px',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '20px'
        }}
      >
        <div
          style={{
            color: '#ffffff',
            fontSize: '36px',
            fontWeight: 900,
            lineHeight: 1.35,
            letterSpacing: '0.02em',
            textTransform: 'uppercase',
            textShadow: '0 4px 20px rgba(0,0,0,0.9)'
          }}
        >
          {highlight ? (
            <>
              {before}
              <span style={{ color: '#ffde59', textDecoration: 'underline', textUnderlineOffset: '6px' }}>
                {highlight}
              </span>
              {after}
            </>
          ) : (
            uppercaseText
          )}
        </div>

        {/* Source and Page Handle */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            width: '100%',
            maxWidth: '840px',
            paddingTop: '16px',
            borderTop: '1px solid rgba(255, 255, 255, 0.12)',
            color: '#94a3b8',
            fontSize: '18px',
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '0.08em'
          }}
        >
          <span>SOURCE: {source}</span>
          <span style={{ opacity: 0.8 }}>{handle}</span>
        </div>
      </div>
    </div>
  );
};

