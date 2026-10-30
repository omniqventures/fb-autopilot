import React from 'react';
import { Still } from 'remotion';
import { QuoteTemplate } from './QuoteTemplate.jsx';
import { FactTemplate } from './FactTemplate.jsx';
import { BrandTemplate } from './BrandTemplate.jsx';
import { MemeTemplate } from './MemeTemplate.jsx';

export const RemotionRoot = () => {
  return (
    <>
      <Still
        id="quote"
        component={QuoteTemplate}
        width={1080}
        height={1350}
        defaultProps={{
          text: "Discipline will carry you when motivation leaves.",
          handle: "@ApexDaily"
        }}
      />
      <Still
        id="fact"
        component={FactTemplate}
        width={1080}
        height={1350}
        defaultProps={{
          text: "Honey found in ancient Egyptian tombs is still edible.",
          keyPhrase: "HONEY NEVER SPOILS",
          source: "Smithsonian Magazine",
          handle: "@ApexDaily"
        }}
      />
      <Still
        id="brand"
        component={BrandTemplate}
        width={1080}
        height={1350}
        defaultProps={{
          brandA: "Coca-Cola",
          brandB: "Pepsi",
          text: "Arguing online for 3 hours vs opening whatever cold can is in the fridge.",
          handle: "@ApexDaily"
        }}
      />
      <Still
        id="meme"
        component={MemeTemplate}
        width={1080}
        height={1350}
        defaultProps={{
          topText: "Me opening my fridge for the 14th time expecting new food to appear.",
          handle: "@ApexDaily"
        }}
      />
    </>
  );
};

