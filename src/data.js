/* ====== EDIT YOUR DETAILS HERE ====== */

export const ME = {
  email: "muhammadharis0038@gmail.com",
  linkedin: "https://www.linkedin.com/in/harisjunaid/",
};

/* Contact form delivery via EmailJS (emailjs.com). Paste your three IDs here:
   serviceId  -> Email Services tab (e.g. "service_abc123")
   templateId -> Email Templates tab (e.g. "template_xyz789")
   publicKey  -> Account > General > Public Key
   These are meant to be public, so it's fine that they sit in the website. */
export const EMAILJS = {
  serviceId: "service_r868hpk",
  templateId: "template_12i6ddn",
  publicKey: "V8Pc31K4d5LJ7G6iX",
};

/* A project with a slug opens its own case study page (content lives in cases.js).
   Without a slug it opens the case-study sheet. Leave a field "" to hide it.
   Put images in /public/images and reference them as "images/your-file.webp". */
export const PROJECTS = [
  {
    slug: "nexcore",
    title: "NexCore Platform",
    cat: "Product design for a field service SaaS",
    role: "UI/UX Designer",
    year: "2026",
    lede: "Product design for NexCore, a SaaS platform for field service teams.",
    problem: "",
    approach: "",
    outcome: "",
    thumb: "images/nexcore/thumb.webp",
    images: [],
  },
  {
    slug: "marcvista",
    title: "MarcVista",
    cat: "Website for an AI, design and engineering company",
    role: "UI/UX Designer",
    year: "",
    lede: "A website for MarcVista, a company doing AI, design, development and hiring.",
    problem: "",
    approach: "",
    outcome: "",
    thumb: "images/marcvista/thumb.webp",
    images: [],
  },
  {
    slug: "king-unlimited",
    title: "King Unlimited",
    cat: "iOS app for buying, selling and bidding on NFTs",
    role: "UI/UX Designer",
    year: "",
    lede: "An iOS app for buying, selling and bidding on NFTs, from onboarding to checkout.",
    problem: "",
    approach: "",
    outcome: "",
    thumb: "images/king-unlimited/thumb.webp",
    images: [],
  },
  {
    slug: "finaquick",
    title: "FinaQuick",
    cat: "Landing page for a business banking product",
    role: "UI/UX Designer",
    year: "",
    lede: "A landing page for FinaQuick, a business banking and finance product.",
    problem: "",
    approach: "",
    outcome: "",
    thumb: "images/finaquick/thumb.webp",
    images: [],
  },
  {
    slug: "arabia-cars",
    title: "Arabia Cars",
    cat: "Marketplace for cars, parts and car services",
    role: "UI/UX Designer",
    year: "",
    lede: "A car marketplace for buying cars, parts and booking car services.",
    problem: "",
    approach: "",
    outcome: "",
    thumb: "images/arabia-cars/thumb.webp",
    images: [],
  },
  {
    slug: "taalimx",
    title: "TaalimX",
    cat: "Teacher dashboard for an EdTech product",
    role: "UI/UX Designer",
    year: "",
    lede: "A teacher dashboard for attendance, class performance and AI built exams.",
    problem: "",
    approach: "",
    outcome: "",
    thumb: "images/taalimx/thumb.webp",
    images: [],
  },
  {
    slug: "skybar",
    title: "Skybar",
    cat: "Desktop app that gives Windows a notch",
    role: "Creator",
    year: "2026",
    lede: "A desktop app that gives Windows a notch for the small things people do all day.",
    problem: "",
    approach: "",
    outcome: "",
    thumb: "images/skybar/thumb.webp",
    images: [],
  },
];

export const SKILLS = ["Product Thinking", "Interaction", "AI Design", "Product Design", "Brand"];

// Second hero line, typed out one after another.
export const TYPED_WORDS = ["Hi, I'm Haris", "I design SaaS", "and dashboards", "and web apps"];
