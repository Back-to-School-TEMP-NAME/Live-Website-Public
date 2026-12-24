// All the website's text that appears in more than one place, or in lists,
// lives here. Change it here and every page updates.

// Our brand name. Change it here and every page updates.
export const brand = 'The Brave Class';

// Our shared inbox. Messages here reach both founders.
export const contactEmail = 'hello@thebraveclass.com';

// Why we're called The Brave Class (shown on the About page).
export const brandStory = {
  title: 'Why “The Brave Class”?',
  paragraphs: [
    'Trying something new with technology takes courage, especially when the news is full of scams and scary headlines.',
    '“Brave” is our promise to help you lose that fear, one small step at a time, with plenty of laughs along the way. And “Class” is because learning should feel like a warm, friendly classroom again: a kind teacher, a small group, and no question too small.',
  ],
};

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/courses', label: 'Courses' },
  { href: '/about', label: 'About & values' },
  { href: '/faq', label: 'FAQ' },
  { href: '/free-class', label: 'Free class' }, // shown as a button, keep it last
];

export const pilot = 'Free pilot classes start February 2027 · 8 to 10 people per class · in English';

// Shown under "How it works", before the steps.
export const taster = "Start with a free taster class on Zoom: meet us, hear how our courses work, and check that your device is ready. There's nothing to pay. Then, when you join a course, you get:";

export const steps = [
  { title: 'A setup call', text: '15 minutes, just for you, before the first class. We help you get into Zoom on your own device, step by step.' },
  { title: 'Five live classes', text: 'One a week, 60 to 90 minutes, with 8 to 10 people. We show each step, you do it, we check together.' },
  { title: 'Recording and handout', text: 'Every class is recorded, and you get a printable sheet with screenshots. Homework is optional.' },
  { title: 'Help afterwards', text: 'Refresher emails and quick warnings about new scams, so you stay up to date.' },
];

export const courses = [
  {
    tag: 'Pilot first',
    title: 'AI for everyday life',
    intro: 'Use AI with confidence at home and at work, and know where its limits are.',
    weeks: [
      "What AI is and isn't: myths versus headlines, and your first chat with an AI assistant",
      'Everyday helpers: writing emails, explaining letters, recipes, trip planning',
      'Fun with photos, voice and video: make a funny video to send the family',
      'Using AI safely: what never to share, spotting fakes and AI scams',
      'AI at work and your future: job worries, real uses, your personal next steps',
    ],
  },
  {
    tag: 'Coming next',
    title: 'Stay safe online',
    intro: 'Spot scams before they reach you, and know what to do if something goes wrong.',
    weeks: [
      'How scammers think: phishing, phone, romance, investment and "it\'s your bank" scams',
      'Passwords made easy: passphrases, password managers, two-step login',
      'Safe devices: updates, Wi-Fi, backups, app permissions',
      'Money safety: online banking, shopping, what to do in the first hour after a scam',
      'AI-powered scams: voice clones, deepfakes, a family safe word, your safety plan',
    ],
  },
];

export const trust = [
  { icon: 'people', title: 'Small live classes', text: '8 to 10 people, so every question gets answered.' },
  { icon: 'lock', title: 'We never ask for passwords', text: 'You practise on safe dummy accounts only.' },
  { icon: 'video', title: 'Every class recorded', text: 'Missed one? Watch it again, with a printed handout.' },
];

// Photos: put the image file in public/images/ and write its path here,
// e.g. '/images/hero-class.jpg'. Leave it empty ('') to show a placeholder.
export const photos = {
  hero: '', // one of you teaching a live class, landscape (4:3), at least 1200px wide
  heroAlt: 'One of our founders teaching a live online class',
};

// The two founders, in their own words.
// Headshots are square (at least 600x600px) in public/images/.
export const founders = [
  {
    name: 'Johann',
    role: 'Mainly teaches Stay safe online',
    bio: "Hi, I'm Johann! I'm from Berlin, Germany, and I'm currently traveling the world with my friend Roan. He's helping me improve my surfing (the waves are still winning), while he's still figuring out how to beat me at chess. I love sports, cooking and a good laugh with friends, and I bring that same energy to teaching you how to stay safe online.",
    photo: '/images/johann.jpg',
  },
  {
    name: 'Roan',
    role: 'Mainly teaches AI for everyday life',
    bio: "Toronto-born, I've tried everything from hockey to Muay Thai to skydiving. These days it's surfing, and teaching Johann to surf. Don't worry, my AI lessons go much better.",
    photo: '/images/roan.jpg',
  },
];

// The founders' story on the About page, in their own words.
export const ourStory = [
  {
    title: 'How we met',
    paragraphs: [
      'We met in a hostel in Cairns, both running low on money, both looking for work, and both having far too much fun. It started with some very competitive games of chess. Then we found a wakeboarding park nearby, and with our money running out, we made the wise decision to go several times a week.',
      'It turned out to be our best idea. After one long session, we walked over to a building site, asked the workers if anyone was hiring, and emailed every company they named that same night. One answered: a drilling company in a town of 7,000 people. Before long we were sharing a little house in the middle of northern Australia.',
    ],
  },
  {
    title: 'How The Brave Class began',
    paragraphs: [
      "For six months we worked hard and talked constantly, which our co-workers weren't always thrilled about. We dreamed up idea after idea, until we landed on one: teaching people AI for everyday life and how to stay safe online.",
      "Around then, our family and friends were taking AI courses for work and coming away with more questions than answers. We'd both found school harder than most, so we knew that feeling. It's like jumping into advanced maths without the basics: you might follow along, but you'll never use it in real life. We wanted to start with the basics and leave no question unanswered.",
      "Staying safe online mattered just as much. Members of both our families had been victims of scams that looked completely real. We realised that scams can fool anyone, so we made staying safe online a core part of what we teach. That's why we started The Brave Class.",
    ],
  },
];

// Casual photos of the two of you together, shown under your story.
// Put each file in public/images/ and write its path in src below, e.g. '/images/together-1.jpg'.
// Describe what's in each photo in alt, for people who can't see it.
export const togetherPhotos = [
  { src: '/images/together-wakeboarding.jpg', alt: 'The two of us and a friend in helmets and life vests, holding wakeboards outside Cairns Wake Park', label: 'Wakeboarding in Cairns' },
  { src: '/images/together-work.jpg', alt: 'The two of us and two co-workers in bright work shirts and sun hats on a building site', label: 'At work in northern Australia' },
  { src: '/images/together-surfing.jpg', alt: "Roan and Johann on the beach with their surfboards, smiling, arms around each other's shoulders", label: 'Surfing together' },
];

export const values = [
  { title: 'Fun and laughter', text: 'Games, group challenges and a few laughs in every class.' },
  { title: 'No fear', text: 'Mistakes are part of learning. Nobody looks stupid here.' },
  { title: 'Safety first', text: 'Practice on dummy accounts, never on your real ones.' },
  { title: 'Honest and open', text: 'We tell you the risks and the benefits, plainly.' },
  { title: 'Faith in people', text: 'Everyone can learn this, at their own pace.' },
  { title: 'A community', text: 'Small classes where you get to know each other.' },
];

export const faqs = [
  { q: 'Do I need to know anything about computers?', a: "No. If you can use a smartphone, make a video call and send an email, you're ready. We ask about your level before the first class, and once you've joined a course we set you up in a 15-minute call." },
  { q: 'Will you ever ask for my passwords or bank details?', a: "Never. We'll never ask you to share your inbox or banking on screen either. All practice happens on safe dummy accounts and made-up scam messages." },
  { q: 'What happens in the free taster class?', a: "It's a short, live class on Zoom, about 15 to 20 minutes long. You meet us, Johann and Roan, and hear how our courses work. It also shows you whether your device works with Zoom. We hold one every week or two, there's nothing to pay, and you don't have to join a course afterwards." },
  { q: "What if I can't make the taster class?", a: "Come to the next one, a week or two later. You can also check your device yourself with Zoom's own free test. If the sound and picture work, you're ready. If they don't, email us and we'll do a quick 5-minute check together.", link: { href: 'https://zoom.us/test', label: "Open Zoom's free test (zoom.us/test)" } },
  { q: 'What if my computer or tablet is too old?', a: "The free taster class or Zoom's free test will usually show you before you pay anything. If your device can't run Zoom, you can join on another one, such as a smartphone, a tablet or a family member's laptop. And if you've paid and your device still can't run the classes after your setup call, we'll refund you in full." },
  { q: 'What if I miss a class?', a: 'Every class is recorded, and you can watch it again until your five-week course ends. You also get a printable handout with the steps and screenshots.' },
  { q: 'Can my son or daughter help me get started?', a: 'Yes. A family member is welcome to sit in on your first class, and many places are booked by adult children for their parents.' },
  { q: 'What does it cost, and can I get a refund?', a: "Our taster classes and the February pilot are free. Prices and the full refund policy will be published before the first paid class in March 2027, and they will always respect your rights under Australian consumer law. One promise we can make now: if your device can't run the classes after your setup call, we'll refund you in full." },
  { q: 'Do I get a certificate?', a: 'Yes, our own certificate of completion. It shows you finished the course, and you are welcome to share it with your family or your employer. It is not an accredited qualification.' },
  { q: 'Will this make me 100% safe from scams?', a: "No course can promise that, and we won't pretend otherwise. You'll learn the habits that stop most scams, and exactly what to do if something goes wrong." },
];

// Must appear on the website, booking form and first slide (see CLAUDE.md).
export const disclaimer =
  'This course teaches general awareness and good habits. It cannot guarantee you will never be scammed or hacked, and it is not financial, legal or technical support for your own accounts. If you think you have been scammed, contact your bank and the police straight away.';
