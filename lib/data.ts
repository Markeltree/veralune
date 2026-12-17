const u = (id: string, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format&fit=crop`;

export const brand = {
  name: "Veralune",
  tagline: "Lab-grown diamonds, crafted by hand",
  email: "hello@veralune.example",
};

export const announcements = [
  "Free gold eternity band with orders over $2,500",
  "Order by December 20 for delivery before the holidays",
  "Complimentary resizing within 60 days",
];

export const nav = [
  {
    label: "Engagement Rings",
    groups: [
      { title: "By Shape", links: ["Oval", "Emerald", "Radiant", "Pear", "Marquise", "Round"] },
      { title: "By Style", links: ["Solitaire", "Hidden Halo", "Pavé", "Three Stone", "Cathedral"] },
      { title: "By Metal", links: ["Yellow Gold", "White Gold", "Rose Gold", "Platinum"] },
    ],
    image: u("1598560917807-1bae44bd2be8", 600),
  },
  {
    label: "Design a Custom Ring",
    groups: [
      { title: "Start Here", links: ["Start With a Setting", "Start With a Diamond", "Book a Design Call"] },
      { title: "Learn", links: ["How It Works", "Diamond Guide", "Ring Sizing"] },
    ],
    image: u("1512163143273-bde0e3cc7407", 600),
  },
  {
    label: "Jewelry",
    groups: [
      { title: "Shop", links: ["Earrings", "Necklaces", "Bracelets", "Wedding Bands", "Gifts"] },
    ],
    image: u("1705575518997-82a71bcc75a2", 600),
  },
  {
    label: "About Veralune",
    groups: [
      { title: "Our House", links: ["Our Story", "Reviews", "Sustainability", "Certification"] },
    ],
    image: u("1633934542430-0905ccb5f050", 600),
  },
];

export const hero = {
  image: u("1762505464756-adda1bd2a343", 2400),
  title: ["Made once,", "kept always."],
  text: "Lab-grown diamond engagement rings, shaped with the care of a family atelier.",
};

export const products = [
  { metal: "14K Yellow Gold", name: "Emerald Cut Pavé Band Engagement Ring", price: 1150, img: u("1598560917807-1bae44bd2be8", 900) },
  { metal: "14K Rose Gold", name: "Cushion Cut Halo Engagement Ring", price: 1290, img: u("1603561591411-07134e71a2a9", 900) },
  { metal: "Platinum", name: "Round Brilliant Split Shank Halo Ring", price: 1480, img: u("1605100804763-247f67b3557e", 900) },
  { metal: "14K White Gold", name: "Round Six Prong Solitaire Engagement Ring", price: 980, img: u("1768423685978-42fe24ec39a0", 900) },
  { metal: "14K White Gold", name: "Pear Cut Cluster Halo Engagement Ring", price: 1340, img: u("1607703829739-c05b7beddf60", 900) },
  { metal: "Platinum", name: "Round Vintage Halo Engagement Ring", price: 1210, img: u("1613945407943-59cd755fd69e", 900) },
  { metal: "14K White Gold", name: "Princess Cut Solitaire Trio Set", price: 1060, img: u("1719924998065-0c60e329ef58", 900) },
];

export const tiles = [
  { title: "Engagement Rings", cta: "Explore rings", img: u("1762505464779-17f78cbfa8b4", 1600) },
  { title: "Design Your Ring", cta: "Start designing", img: u("1702564696103-5a80926c45cf", 1600) },
];

export const steps = {
  title: "Shaped around you",
  intro: "Every detail is considered, because this is the piece you will look at every day for the rest of your life.",
  items: [
    {
      title: "Choose your setting",
      text: "Begin with one of our hand-finished settings, or sketch something entirely new with our designers.",
      cta: "Browse settings",
      img: u("1579555973297-560c43ca7562", 1400),
    },
    {
      title: "Choose your diamond",
      text: "Compare certified lab-grown stones side by side, with a gemologist on hand to answer every question.",
      cta: "Browse diamonds",
      img: u("1599707367072-cd6ada2bc375", 1400),
    },
    {
      title: "Make it yours",
      text: "Add an engraving, a hidden halo or a second stone. We send renders for your sign-off before we cast.",
      cta: "Book a design call",
      img: u("1512163143273-bde0e3cc7407", 1400),
    },
  ],
};

export const dream = {
  title: ["A ring made", "only for you"],
  lead: "Learned at a family bench. Made to be handed down at yours.",
  text: "Veralune pairs decades of goldsmithing with a calmer way to choose forever: honest pricing, certified lab-grown diamonds and a designer who stays with you from first sketch to final polish.",
  cta: "Our story",
  img: u("1588814096146-e7c56156f9f8", 1800),
};

export const reviews = {
  google: [
    { name: "Sample guest A.", initial: "S", text: "Placeholder review. Replace with a real customer quote collected with permission.", when: "1 week ago" },
    { name: "Sample guest B.", initial: "K", text: "Placeholder review. The team walked us through every option without any pressure.", when: "2 weeks ago" },
    { name: "Sample guest C.", initial: "A", text: "Placeholder review. Quick replies and the ring arrived exactly as rendered.", when: "3 weeks ago" },
    { name: "Sample guest D.", initial: "M", text: "Placeholder review. Resizing was free and handled within a few days.", when: "1 month ago" },
    { name: "Sample guest E.", initial: "R", text: "Placeholder review. The custom setting came out better than the sketch.", when: "1 month ago" },
  ],
  trustpilot: [
    { name: "Sample buyer F.", initial: "J", text: "Placeholder review. Replace with a verified review from your review platform.", when: "5 days ago" },
    { name: "Sample buyer G.", initial: "L", text: "Placeholder review. Packaging and certificate were beautifully presented.", when: "2 weeks ago" },
    { name: "Sample buyer H.", initial: "D", text: "Placeholder review. Clear timelines and honest advice on stone size.", when: "3 weeks ago" },
    { name: "Sample buyer I.", initial: "N", text: "Placeholder review. Would happily come back for our wedding bands.", when: "1 month ago" },
  ],
};

export const diamonds = {
  title: "Lab-grown diamonds",
  text: "Know exactly what you are wearing: every stone is certified, traceable and graded independently.",
  img: u("1633934542430-0905ccb5f050", 1200),
  shapes: ["Oval", "Marquise", "Emerald", "Radiant", "Pear", "Cushion", "Princess", "Heart", "Asscher", "Round"],
};

export const craft = {
  title: "Our craft, your story",
  text: "Thoughtfully made and entirely yours. A few of the moments our pieces have been part of.",
  items: [
    u("1782786660893-d2fd16cb49b7", 800),
    u("1762505464779-17f78cbfa8b4", 800),
    u("1611146942956-d6be598e13cd", 800),
    u("1529634806980-85c3dd6d34ac", 800),
    u("1763129636638-615f11f1ad80", 800),
  ],
};

export const gallery = {
  title: "The gallery",
  text: "Proposals, promises and quiet moments from the people who wear Veralune.",
  items: [
    { img: u("1763129636696-0bda22154cf7", 1000), span: 2 },
    { img: u("1514432433435-ce2c7903dfba", 700), span: 1 },
    { img: u("1542286777-b6499aa99a0a", 1000), span: 2 },
    { img: u("1766583463515-f8f5925faad2", 700), span: 1 },
    { img: u("1775717522396-5d56c0c9aeae", 1000), span: 2 },
  ],
};

export const marquee = ["Lifetime warranty", "Certified lab-grown diamonds", "Honest pricing", "Free resizing"];

export const footer = {
  note: "Worth keeping. Our letters share new designs first, along with what we have learned about making jewelry that lasts generations.",
  columns: [
    { title: "About Veralune", links: ["Our Story", "Reviews", "Sustainability", "Lab-Grown Diamonds", "Certification", "Journal"] },
    { title: "Client Care", links: ["FAQs", "Warranty", "Ring Sizing Guide", "Shipping & Returns", "Contact Us", "Book a Consultation"] },
    { title: "Create Your Ring", links: ["Shop by Shape", "Shop by Style", "Shop by Metal", "All Engagement Rings", "Custom Rings", "Wedding Bands"] },
  ],
};

export const popup = {
  eyebrow: "Holiday gift · while stocks last",
  title: ["A gold eternity band,", "on us"],
  text: "With every engagement ring order of $2,500 or more. Added automatically at checkout, no code needed.",
  img: u("1705575518997-82a71bcc75a2", 900),
};
