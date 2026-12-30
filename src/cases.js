/* Case study pages, keyed by the project's slug in data.js.
   Each chapter is one visual with a short note above it. */

const N = "images/nexcore/";
const F = "images/finaquick/";
const T = "images/taalimx/";
const A = "images/arabia-cars/";
const M = "images/marcvista/";
const NFT = "images/king-unlimited/";
const S = "images/skybar/";

export const CASES = {
  nexcore: {
    title: "NexCore Platform",
    subtitle:
      "A field service platform where one job gets seen by five different people. Office staff, managers, clients, the person at the store and the technician on site all look at the same record, just in their own way.",
    meta: [
      ["Role", "UI/UX Designer"],
      ["Platforms", "Web panels, iOS and Android app"],
      ["Scope", "5 panels, 4 pipelines"],
      ["Year", "2026"],
    ],
    cover: { src: N + "00-cover.webp", w: 2400, h: 1800, alt: "NexCore cover: One job, five points of view. The technician app and the Admin Overview dashboard showing the same AutoZone job" },
    story: [
      ["The problem", "Every job goes through a bunch of people and each of them needs a different slice of it. On top of that, the older specs gave every little tool its own tab, so finding out why a job was stuck meant knowing where to look."],
      ["What I did", "I kept navigation to one level, made every record open as list, then drawer, then full page, and put whatever is blocking the job right at the top. Nothing is allowed to fail quietly, and access is set per tab instead of per button."],
      ["Where it landed", "One shared status model across five panels, and a spec where every tab ends in numbered rules the team can turn straight into tickets and test cases."],
    ],
    chapters: [
      { title: "Overview", note: "The whole thing in one screen. Office staff, managers, clients, store managers and technicians all work off one shared record, from the first request to the final payment.", src: N + "01-overview.webp", w: 2400, h: 2733, alt: "Overview of NexCore with the Admin Overview dashboard and key numbers: 5 panels, 4 pipelines, 11 admin destinations, 1 status model, 0 nested tabs" },
      { title: "The challenge", note: "Here's what made this one tricky. Same job, five scopes, and some steps that involve money or paperwork have to stop work and say so clearly.", src: N + "02-challenge.webp", w: 2400, h: 1467, alt: "The challenge: too many places to look, the same job with five scopes, and money and compliance gates" },
      { title: "Who it's for", note: "Five panels, one for each kind of person. The jobs and statuses stay the same everywhere, only the scope and the actions change.", src: N + "03-panels.webp", w: 2400, h: 1433, alt: "Five panels: Admin, Manager, B2B Client, End Customer and the Technician app, with their navigation and scope" },
      { title: "The system", note: "Four pipelines that all read from one status model. So a job looks the same no matter which panel you open it in.", src: N + "04-system.webp", w: 2400, h: 1900, alt: "Service, Installation, Inspection and Deficiency pipelines laid out over one shared set of statuses" },
      { title: "Six rules", note: "These came straight out of the product flows. Learn one screen and you can pretty much read all of them.", src: N + "05-principles.webp", w: 2400, h: 1650, alt: "Six design principles, from one level of navigation to live reflection across panels" },
      { title: "Admin panel", note: "Where office staff spend their day. One grid for every job, a drawer that shows the blocker first, and a deposit gate you can override but never quietly.", src: N + "06-admin.webp", w: 2400, h: 3333, alt: "Admin panel screens: the Jobs grid, the job drawer with a next step banner, and the override deposit gate dialog" },
      { title: "From the outside in", note: "The manager gets a board, the client approves and signs quotes in their own portal, and the person at the store sees a simple timeline with zero internal jargon.", src: N + "07-outside-in.webp", w: 2400, h: 3467, alt: "Manager pipeline board, the client quote approval and e-signature dialog, and the end customer live visit timeline" },
      { title: "Technician app", note: "Out in the field you don't want options, you want the next thing to do. So there's always one sticky action, and it keeps working offline.", src: N + "08-technician.webp", w: 2400, h: 2333, alt: "Technician app screens: My Jobs with a new offer, and the job workspace with a Check in button" },
      { title: "How it fits together", note: "One installation job from request to payment. Every step happens in one panel and the others just catch up by themselves.", src: N + "09-flow.webp", w: 2400, h: 1967, alt: "Eight steps of an installation job across panels, and how one check in shows up in every panel" },
      { title: "What it delivers", note: "A big product that still behaves the same wherever you open a job, plus a spec the team can build and test against.", src: N + "10-delivers.webp", w: 2400, h: 1267, alt: "Results: 11 places to look, 4 signals on every refusal, 1 status everywhere, rules ready for tickets" },
      { title: "What's next", note: "A few things still need answers from the business before those screens can be locked in.", src: N + "11-next.webp", w: 2400, h: 1417, alt: "Open questions for the business, such as inspection types, trip fees and reminder channels" },
    ],
  },

  finaquick: {
    title: "FinaQuick",
    subtitle:
      "A landing page for FinaQuick, a business banking and finance product. The goal was simple: make banking feel easy in the first few seconds, and keep that feeling all the way down to the footer.",
    meta: [
      ["Role", "UI/UX Designer"],
      ["Type", "Landing page"],
      ["Platform", "Web"],
      ["Scope", "8 sections, one scroll"],
    ],
    cover: { src: F + "00-cover.webp", w: 2400, h: 1800, alt: "FinaQuick cover: Effortless banking. Smarter finances. The landing page in a browser window with floating income cards" },
    story: [
      ["The problem", "Banking for a business usually feels slow and full of paperwork. The page had to win people over fast and explain a lot of features without turning into a wall of text."],
      ["What I did", "One promise up top, two clear buttons, and the actual product right under it as proof. Then soft cards you can scan in seconds, with one solid blue card in each grid so your eye knows where to land first."],
      ["Where it landed", "Eight sections that feel like one page. Same blue, same soft cards and the same highlighted keyword in every heading, so it reads as one brand from the hero to the footer."],
    ],
    chapters: [
      { title: "The hero", note: "The first screen has one job: sell the product. A short promise, Get Started and Request a demo, and a live dashboard with floating income cards so people see the real thing straight away.", src: F + "01-hero.webp", w: 2400, h: 1800, alt: "FinaQuick hero with a dark pill navigation, the headline Effortless Banking. Smarter Finances., two buttons and a sales dashboard with floating income cards" },
      { title: "The full page", note: "Eight sections, one scroll. Hero, vision, approach, about, features, testimonials, FAQ and footer, all using the same blue accent and soft cards.", src: F + "02-full-page.webp", w: 2400, h: 1800, alt: "The full FinaQuick landing page split into three columns, from the hero down to the FAQ and footer" },
      { title: "Approach and features", note: "Lots of features, but nothing you have to dig for. Each grid starts with one solid blue card for the most important point, and the tools section opens with a big transactions card before the smaller ones.", src: F + "03-approach.webp", w: 2400, h: 1800, alt: "The Our approach grid with four value cards, one in solid blue, and the Accounting and Financial Management Tools grid" },
      { title: "Testimonials and FAQ", note: "Trust first, then answers. Light, dark and blue testimonial cards keep the rhythm going, and the open FAQ question turns brand blue so you always know where you are.", src: F + "04-testimonials.webp", w: 2400, h: 1800, alt: "Three testimonial cards in light, dark and blue, and an FAQ list with the open question in blue" },
      { title: "UI details", note: "The small stuff that makes it feel like one brand. One blue, near black type, and the keyword in each heading marked like selected text.", src: F + "05-ui-details.webp", w: 2400, h: 1800, alt: "UI details: the signature headline, the colour palette, the floating navigation pill, buttons and labels, a floating stat card and the blue feature card" },
    ],
  },

  taalimx: {
    title: "TaalimX",
    subtitle:
      "A dashboard for teachers. Attendance, class performance and exams that AI drafts for you, all in one place and in English, Arabic and Urdu.",
    meta: [
      ["Role", "UI/UX Designer"],
      ["Type", "Teacher dashboard"],
      ["Platform", "Web"],
      ["Languages", "English, Arabic, Urdu"],
    ],
    cover: { src: T + "00-cover.webp", w: 2400, h: 1800, alt: "TaalimX cover on yellow: the teacher dashboard with attendance cards, a performance chart and a Today's performance gauge" },
    story: [
      ["The problem", "Teachers juggle attendance, results and exam prep, usually across a bunch of tools. They needed one place to see how the class is doing and figure out what to do next, in the language they actually work in."],
      ["What I did", "Put the numbers a teacher checks every morning right at the top, kept the UI quiet with black and soft grey, and saved the warm cocoa and amber for data. Then I let AI do the boring parts, like suggesting activities and writing the first draft of an exam."],
      ["Where it landed", "Four screens that work together: the dashboard, Assessment Overview, AI Recommendations and Create Exam. The language switch for English, Arabic and Urdu sits in the header on every screen."],
    ],
    chapters: [
      { title: "Teacher dashboard", note: "Everything a teacher needs at a glance. Present, absent and leave counts up top, a performance trend across the year, and a gauge plus a running log for today.", src: T + "01-dashboard.webp", w: 2400, h: 1800, alt: "The TaalimX dashboard with attendance cards, a class performance chart, a Today's performance gauge and a log of student activity" },
      { title: "Assessment and AI", note: "From class results to next steps. Assessment Overview tracks scores, attendance and risk, and AI Recommendations turns that into activities a teacher can apply or save for later.", src: T + "02-assessment.webp", w: 2400, h: 1800, alt: "Assessment Overview with top scorer, at risk students and class average, next to AI Recommendations with Apply and Save for later buttons" },
      { title: "Create exam", note: "Let AI write the first draft. Upload a chapter and the exam gets built from it, or set it up by hand. Either way you can save a draft and come back later.", src: T + "03-create-exam.webp", w: 2400, h: 1800, alt: "The Create Exam screen with a file upload area, exam details, exam setup and question and answer fields" },
      { title: "Four screens", note: "Here's how they sit together. Same header, same cards and the same language switch everywhere, so moving between screens never feels like a new app.", src: T + "04-screens.webp", w: 2400, h: 1800, alt: "All four TaalimX screens side by side: Dashboard, AI Recommendations, Assessment Overview and Create Exam" },
      { title: "UI details", note: "Quiet UI with two warm accents. Black and soft grey carry the interface, and cocoa and amber only show up where the data needs a colour.", src: T + "05-ui-details.webp", w: 2400, h: 1800, alt: "UI details: a stat card, the attendance gauge, the colour palette, an AI recommendation card, the language switch and a student table row" },
    ],
  },

  "arabia-cars": {
    title: "Arabia Cars",
    subtitle:
      "A car marketplace where you can buy a car, grab parts and book a car service, all in one place. The page had to make finding the right car feel quick, even with a lot on offer.",
    meta: [
      ["Role", "UI/UX Designer"],
      ["Type", "Car marketplace"],
      ["Platform", "Web"],
      ["Scope", "Cars, parts and services"],
    ],
    cover: { src: A + "00-cover.webp", w: 2400, h: 1800, alt: "Arabia Cars cover on navy: the homepage with the Find your Perfect Car search, plus a car card and a tinting service card floating beside it" },
    story: [
      ["The problem", "Cars, parts and services usually live on different sites. Putting them together risks a messy page where nobody can find anything, and people mostly come here to find one car fast."],
      ["What I did", "Search comes first, with a short headline, four trust chips, one search bar and five quick filters. Then cars, parts and services all use the same card, so once you get one listing you get them all."],
      ["Where it landed", "One page from search to footer. Navy opens and closes it, the listings sit on a clean white sheet in the middle, and one blue marks the main action everywhere."],
    ],
    chapters: [
      { title: "Hero and search", note: "Search first, browse second. Everything above the fold points you to finding a car: the headline, the trust chips, the search bar and the quick filters.", src: A + "01-hero.webp", w: 2400, h: 1800, alt: "The Arabia Cars hero with the Find your Perfect Car headline, four trust chips, a search bar and filters for condition, make, model, trim and city" },
      { title: "The full page", note: "Navy frames the page and the marketplace sits on one white sheet in between. Hero, cars, products, services, help, FAQ and the footer, in one scroll.", src: A + "02-full-page.webp", w: 2400, h: 1800, alt: "The full Arabia Cars page in three parts: hero and newly added cars, products and services, then help, FAQ and the footer" },
      { title: "One card family", note: "Cars, parts and services all share one card: photo, title, a price tag in QAR, then who's selling it. Learn it once and you can scan the whole page.", src: A + "03-listings.webp", w: 2400, h: 1800, alt: "Newly Added Cars, Newly Added Products and Newly Added Services, all built from the same card pattern" },
      { title: "Help and FAQ", note: "Before the footer, the page splits people into two paths: looking for a car or servicing one. Then the FAQ answers the usual questions, sorted by topic.", src: A + "04-help-faq.webp", w: 2400, h: 1800, alt: "The What can we Help you with section with two path cards, next to a Frequently Asked Questions block with topic tabs" },
      { title: "UI details", note: "One blue, used on purpose. Solid blue is for the main action, and its pale tint handles the secondary buttons and links.", src: A + "05-ui-details.webp", w: 2400, h: 1800, alt: "UI details: the navy hero search, the colour palette, the button styles, a car card and a service card" },
    ],
  },

  marcvista: {
    title: "MarcVista",
    subtitle:
      "A website for MarcVista, a company doing AI, design, development and hiring under one roof. The site had to explain a lot of services without feeling like a wall of offers.",
    meta: [
      ["Role", "UI/UX Designer"],
      ["Type", "Company website"],
      ["Platform", "Web"],
      ["Scope", "6 services, one page"],
    ],
    cover: { src: M + "00-cover.webp", w: 2400, h: 1800, alt: "MarcVista cover on deep maroon: the homepage with the Get Market Ready Solutions headline, an AI Solutions card and a yellow Let's Connect sticky note" },
    story: [
      ["The problem", "MarcVista does a lot: AI, design, development, sales and hiring. Put all of that on one page and it can easily turn into noise, so it needed a clear order and one strong colour."],
      ["What I did", "A bold promise up top with two clear buttons, then proof straight after. The six services share one card, the trust points and the process sit on calm light cards, and maroon only shows up where it matters."],
      ["Where it landed", "Mostly white pages with maroon moments for the services, the main buttons and the footer. Plus a little sticky note at the end that makes saying hi feel easy."],
    ],
    chapters: [
      { title: "Hero and about", note: "A bold promise, then the proof. A two line headline and two buttons, followed right away by who MarcVista is and what makes it different.", src: M + "01-hero.webp", w: 2400, h: 1800, alt: "The MarcVista hero with the Get Market Ready Solutions headline, Book Strategy Call and Hire A+ Talent buttons, and the About section with a maroon What Sets Us Apart card" },
      { title: "The full page", note: "White pages, maroon moments. Most of the page stays white, and maroon is saved for the services, the main buttons and the footer.", src: M + "02-full-page.webp", w: 2400, h: 1800, alt: "The full MarcVista page in three parts: hero, about and services, then why MarcVista and how we work, then case studies, the call to action and the footer" },
      { title: "Six services", note: "Six services, one card system. Each one gets an icon tile, a one line summary and the same Learn More button, all on deep maroon.", src: M + "03-services.webp", w: 2400, h: 1800, alt: "Six service cards on deep maroon: AI Solutions, UI/UX Design, Web Development, E-Commerce Solutions, Sales Development and Hire A+ Players" },
      { title: "Why us and process", note: "Reasons to trust, then steps to follow. Light grey cards and rose icon tiles keep things calm after the dark services, and the five process steps wind along a path like a little journey.", src: M + "04-why-process.webp", w: 2400, h: 1800, alt: "The Why MarcVista grid with six reasons, and the How We Work section with five steps on a winding path" },
      { title: "Case studies and CTA", note: "Real work first, then a friendly nudge. Three case study cards lead into a playful sticky note call to action before the maroon footer wraps it up.", src: M + "05-case-studies.webp", w: 2400, h: 1800, alt: "Three case study cards, a Ready to Build Smarter Systems call to action with a sticky note, and the maroon footer" },
      { title: "UI details", note: "Maroon, used with restraint. Glossy maroon buttons handle every call to action, and rose tints and soft greys do the rest.", src: M + "06-ui-details.webp", w: 2400, h: 1800, alt: "UI details: buttons and badges, the highlight card, the colour palette, a process step, a service card and the Let's Connect sticky note" },
    ],
  },

  "king-unlimited": {
    title: "King Unlimited",
    subtitle:
      "King Unlimited is an iOS app for buying, selling and bidding on NFTs. I designed the whole flow, from the first onboarding slide to placing a bid and paying for a piece.",
    meta: [
      ["Role", "UI/UX Designer"],
      ["Type", "NFT marketplace"],
      ["Platform", "iOS app"],
      ["Scope", "9 screens, one flow"],
    ],
    cover: { src: NFT + "00-cover.webp", w: 2400, h: 1800, alt: "King Unlimited NFT marketplace iOS app cover with the Buy, Sell and Bid with Confidence headline and phone screens on a dark teal backdrop" },
    story: [
      ["The problem", "NFT apps can feel confusing and a bit risky, especially for people who are new to them. Bids, prices and wallets all pile up fast, so the app had to feel simple and safe from the very first screen."],
      ["What I did", "A short onboarding that tells one story, quick sign up forms, and a feed that gets you from a piece you like to checkout in three taps. For bidding I put the price and the countdown front and centre so nobody has to dig."],
      ["Where it landed", "A dark, spacey look with frosted glass cards and one indigo gradient for the main action on every screen. Nine screens that feel like one smooth flow."],
    ],
    chapters: [
      { title: "Onboarding", note: "Three slides, one story. Each slide puts its key word in a frosted pill so it pops, and a single Get Started button takes you in.", src: NFT + "01-onboarding.webp", w: 2400, h: 1800, alt: "Three onboarding screens with large NFT artwork, a highlighted key word in a frosted pill and a Get Started button" },
      { title: "Sign in and create account", note: "Short forms on frosted glass. Just the fields you need, one gradient button to continue, and Google or Facebook if you'd rather skip typing.", src: NFT + "02-sign-in.webp", w: 2400, h: 1800, alt: "Sign in and create account screens with frosted input fields, a gradient action button and Google and Facebook sign up options" },
      { title: "Browse, view and pay", note: "From feed to checkout in three taps. Browse the feed, open a piece to see the details, then pay without ever feeling lost.", src: NFT + "03-browse-pay.webp", w: 2400, h: 1800, alt: "The home feed, an NFT detail screen and the payment screen side by side" },
      { title: "Live bidding", note: "Bids you can read at a glance. The price and countdown sit right up top, a summary band shows the starting bid, latest bid and number of bidders, and you can filter by All, Latest or Oldest.", src: NFT + "04-live-bidding.webp", w: 2400, h: 1800, alt: "Live bidding screens with the current price, a countdown timer, a bid summary band and a list of bids with All, Latest and Oldest filters" },
      { title: "Nine screens", note: "Nine screens, one flow. Seen all together, every screen shares the same backdrop, cards and buttons, so moving between them feels natural.", src: NFT + "05-nine-screens.webp", w: 2400, h: 1800, alt: "All nine screens of the King Unlimited app laid out together" },
      { title: "UI details", note: "Space dark, frosted glass. A black to teal backdrop, see through controls, and an indigo gradient saved for the main action.", src: NFT + "06-ui-details.webp", w: 2400, h: 1800, alt: "UI details: the dark teal backdrop, frosted controls, the indigo gradient button and other components" },
    ],
  },

  skybar: {
    title: "Skybar",
    subtitle:
      "Skybar is a desktop app I made that gives Windows a notch. One quiet place at the top of the screen for the small things people do all day.",
    meta: [
      ["Role", "Creator"],
      ["Type", "Desktop app"],
      ["Platform", "Windows 10 and 11"],
      ["Timeline", "Oct to Dec 2026"],
    ],
    link: { href: "https://getskybar.netlify.app", label: "Try Skybar ↗" },
    cover: { src: S + "00-cover.webp", w: 1440, h: 753, alt: "Skybar cover: Giving Windows a notch. A smiling laptop with a notch at the top of its screen, with little drawn characters for music, messages, calendar, files and Wi-Fi flying up to it" },
    story: [
      ["The problem", "Joining Wi-Fi, changing the volume, starting a timer. Each one takes seconds, but on Windows every one of them lives in its own window or menu, away from what you were doing."],
      ["What I did", "I gave Windows a notch. It rests as a thin strip, speaks up for a couple of seconds when something happens, and opens a full panel when you point at it. Each panel answers one question, in plain words."],
      ["Where it landed", "Skybar is out now as version 0.9.1, free for Windows 10 and 11. It's tiny, barely touches memory or the processor, and keeps everything on your laptop."],
    ],
    chapters: [
      { title: "Before and after", note: "Small jobs, scattered everywhere. Nine little jobs used to mean nine different windows and menus. Now they all sit behind one notch.", src: S + "01-small-jobs.webp", w: 1440, h: 759, alt: "Before: nine separate tiles for music, calendar, Wi-Fi, messages, files, timer, weather, volume and system. After: the same nine behind one notch at the top of the screen" },
      { title: "Three levels of attention", note: "There when you point at it, gone when you don't. Resting shows weather and music in a strip you can forget about, Speaking drops a message down for about two seconds, and Open shows the full panel. It always picks the smallest one that does the job.", src: S + "02-attention.webp", w: 1440, h: 1250, alt: "The three states of the notch: Resting with weather and music, Speaking with a message dropping down, and Open with the full timer panel" },
      { title: "One question per panel", note: "No settings maze. Can I get online? Why is it slow? Where do I put this? Did that work? Each panel answers its question first and keeps the words simple.", src: S + "03-panels.webp", w: 1440, h: 1507, alt: "Four panels: Wi-Fi networks, system usage for processor, memory, graphics and storage, a tray for dropping files, and quick replies for volume and charging" },
      { title: "Keyboard first", note: "Leave the mouse alone. Hold Alt for half a second and the notch opens, the arrow keys move around, Enter picks and Esc puts it away. In full screen games it steps aside completely.", src: S + "04-keyboard.webp", w: 1440, h: 468, alt: "The Alt key and the four arrow keys, used to open and move around the notch" },
      { title: "Yours to shape", note: "Three shapes, four looks. Pick Notch, Soft or Island, park it at the top, left or right or let it float, then dress it in Skybar blue, Black, Glass or Light.", src: S + "05-shapes.webp", w: 1440, h: 717, alt: "The three notch shapes, Notch, Soft and Island, and the four looks, Skybar, Black, Glass and Light" },
      { title: "A sky, not a settings page", note: "Every tool is a small hand drawn character flying up to the top of the screen, so a system utility feels friendly. Five colours from Night to Coral, Fraunces for headlines and Figtree for everything you read in a hurry.", src: S + "06-look.webp", w: 1440, h: 909, alt: "The drawn characters for music, messages, calendar, files and Wi-Fi, the five colour swatches, and the two typefaces, Fraunces and Figtree" },
      { title: "Light and private", note: "Something running all day should cost almost nothing. The whole app is 2.5 MB and uses about 45 MB of memory and under 1% of the processor while closed. There's no account, and nothing leaves your laptop.", src: S + "07-light-private.webp", w: 1440, h: 958, alt: "Numbers: 2.5 MB for the whole app, 45 MB of memory and under 1% of the processor while closed, and a Private by nature card" },
      { title: "What I learned", note: "Staying quiet is a feature. Deciding when the notch should disappear mattered as much as deciding what it shows.", src: S + "08-look-up.webp", w: 1440, h: 470, alt: "Look up, it's all there. Skybar is out as version 0.9.1, free for Windows 10 and 11, with a note on what I learned" },
    ],
  },
};
