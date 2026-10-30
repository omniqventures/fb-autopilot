import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const HASHTAGS_FILE = path.resolve(__dirname, '../../config/hashtags.json');
const CAPTIONS_DIR = path.resolve(__dirname, '../../output/captions');

// Track last used openers to guarantee structure variation and no duplicate consecutive openers
let lastOpenerIndex = -1;

const HOOK_PATTERNS = {
  quote: [
    "Read this once, then read it again.",
    "A hard truth most people avoid admitting.",
    "The difference between where you are and where you want to be.",
    "Quiet discipline speaks louder than any goal announcement.",
    "Something worth remembering before tomorrow begins."
  ],
  fact: [
    "Nature is stranger than fiction.",
    "You probably didn't know this about our world.",
    "A quick reality check on how incredible nature really is.",
    "One of those facts that sounds completely made up until you check it.",
    "The world is full of bizarre details."
  ],
  brand: [
    "The eternal food debate continues.",
    "Every single grocery run ends up like this.",
    "We all know someone with this exact opinion.",
    "The greatest rivalry of our generation.",
    "Some people take their fast food very seriously."
  ],
  meme: [
    "Too accurate for a random weekday.",
    "Nobody warned us adulting would look like this.",
    "This felt personal.",
    "We have all been in this exact situation.",
    "Every single time without fail."
  ]
};

const VALUE_PATTERNS = {
  quote: [
    "True progress doesn't make noise. It compounds in the dark.",
    "Consistency over excitement wins every single time.",
    "Protect your energy from distractions that don't add to your life.",
    "The standard you walk past is the standard you accept."
  ],
  fact: [
    "Evolutionary biology has answers to problems we haven't even thought to ask.",
    "Details like this remind us how intricate living systems are.",
    "Science continues to uncover things that challenge conventional wisdom."
  ],
  brand: [
    "At the end of the day, hungry humans will eat whatever is served first.",
    "Brand loyalty is real until the other option is on special offer.",
    "Everyone argues in the comments, but both drive-thrus stay packed."
  ],
  meme: [
    "Sometimes the only rational response to chaos is laughing about it.",
    "If you can't fix it in the next 5 minutes, give it a rest.",
    "Humor makes the everyday grind slightly more manageable."
  ]
};

const NATURAL_QUESTIONS = {
  quote: [
    "What's one habit that has made the biggest difference in your focus?",
    "Do you prefer working early in the morning or late at night?",
    "What piece of advice helped you stop overthinking?",
    "How do you reset when your motivation dips?"
  ],
  fact: [
    "What's a weird fact that has stuck with you for years?",
    "Did you know about this before reading it today?",
    "Which scientific discovery has fascinated you the most?",
    "If you could study any animal in the wild, which would it be?"
  ],
  brand: [
    "Which side of this debate are you on?",
    "What is your ultimate go-to comfort order?",
    "Does your family disagree on which brand is better?",
    "If one of these had to disappear forever, which one do you save?"
  ],
  meme: [
    "Can you relate to this or is it just me?",
    "What is the most ridiculous thought you've had at 3 AM?",
    "What's your current coping mechanism for a long week?",
    "Who in your life would do this exact same thing?"
  ]
};

export function writeCaption(item, options = {}) {
  const style = item.style || 'quote';
  const id = item.id || `post-${Date.now()}`;

  if (!fs.existsSync(CAPTIONS_DIR)) {
    fs.mkdirSync(CAPTIONS_DIR, { recursive: true });
  }

  const hooks = HOOK_PATTERNS[style] || HOOK_PATTERNS.quote;
  let hookIdx = Math.floor(Math.random() * hooks.length);
  if (hookIdx === lastOpenerIndex && hooks.length > 1) {
    hookIdx = (hookIdx + 1) % hooks.length;
  }
  lastOpenerIndex = hookIdx;
  const hook = hooks[hookIdx];

  const valueList = VALUE_PATTERNS[style] || VALUE_PATTERNS.quote;
  const value = valueList[Math.floor(Math.random() * valueList.length)];

  const questions = NATURAL_QUESTIONS[style] || NATURAL_QUESTIONS.quote;
  const question = questions[Math.floor(Math.random() * questions.length)];

  // Hashtags: 3-5 from hashtags.json plus topic tags
  let tagPool = [];
  try {
    const rawTags = JSON.parse(fs.readFileSync(HASHTAGS_FILE, 'utf-8'));
    tagPool = [...(rawTags[style] || []), ...(rawTags.general || [])];
  } catch (err) {
    tagPool = ['#dailyfocus', '#mindset', '#perspective', '#trending'];
  }

  // Shuffle and pick 4
  const shuffled = tagPool.sort(() => 0.5 - Math.random());
  const selectedTags = shuffled.slice(0, 4);

  const captionContent = [
    `Hook: ${hook}`,
    `Line: ${value}`,
    `Q: ${question}`,
    `Hashtags: ${selectedTags.join(' ')}`
  ].join('\n\n');

  const filePath = path.join(CAPTIONS_DIR, `${id}.txt`);
  fs.writeFileSync(filePath, captionContent, 'utf-8');

  return {
    id,
    filePath,
    hook,
    value,
    question,
    hashtags: selectedTags,
    fullText: captionContent
  };
}

