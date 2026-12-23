/* All editable content lives here. The Admin Panel will manage this later. */
window.SITE = {
  name: "Abdul-Razzaq Mir",
  work: [
    { t: "Brand Launch Reel", c: "Video Editing", g: ["#ff6a1a", "#7a2a00"], img: "" },
    { t: "Product Ad Spot", c: "Digital Media", g: ["#1f8bff", "#0a2a5c"], img: "" },
    { t: "YouTube Documentary", c: "Video Editing", g: ["#ff8a3d", "#2b1a4a"], img: "" },
    { t: "Short-Form Series", c: "Content Creation", g: ["#2fb4ff", "#4a1d00"], img: "" },
    { t: "Agency Website", c: "Web Development", g: ["#ff6a1a", "#0e3a7a"], img: "" },
    { t: "AI Promo Video", c: "AI + Video", g: ["#3d7bff", "#7a2a00"], img: "" }
  ],
  quotes: [
    { q: "Abdul turned hours of messy footage into a story our audience couldn't stop watching. Delivered early, too.", n: "Sample Client One", r: "Founder, Brand Name" },
    { q: "Professional, fast and easy to work with. Our engagement doubled after the first edited series.", n: "Sample Client Two", r: "Marketing Lead, Company Name" },
    { q: "He understood the brief right away and gave us a website and videos that feel like one brand.", n: "Sample Client Three", r: "Creator, Channel Name" }
  ],
  brands: ["Brand One", "Nova Studio", "Pixel Forge", "Orbit Media", "Northwind", "Blue Harbor", "Ember Co.", "Skyline Labs"]
};

/* Portfolio projects. cat: youtube | reels | grading. Leave img empty to show the gradient placeholder. */
window.SITE.cats = [
  { k: "youtube", l: "YouTube Long Form" },
  { k: "reels", l: "Short-Form Reels" },
  { k: "grading", l: "Color Grading & Sound Design" },
  { k: "social", l: "Social Media Posts & Graphics" },
  { k: "web", l: "Web Development Projects" },
  { k: "ai", l: "AI Tools & Automations" }
];
window.SITE.projects = [
  { cat: "youtube", t: "Tech Review Deep Dive", d: "Cut 40 minutes of raw footage into a tight 12-minute story.", l: "Restructured the script on the timeline, added B-roll, graphics and chapter pacing so viewers stayed to the end.", g: ["#ff6a1a", "#6a2400"], img: "" },
  { cat: "youtube", t: "Documentary Style Vlog", d: "Built a narrative arc from hours of travel clips.", l: "Selected the best moments, shaped the story beats and layered music and ambience for a cinematic feel.", g: ["#1f8bff", "#0a2a5c"], img: "" },
  { cat: "youtube", t: "Podcast Episode Edit", d: "Multi-camera edit with clean cuts and branded lower thirds.", l: "Synced three cameras, removed dead air and added captions, chapters and a branded intro.", g: ["#ff8a3d", "#2b1a4a"], img: "" },
  { cat: "youtube", t: "Educational Explainer", d: "Animated graphics and pacing that make ideas easy to follow.", l: "Designed motion graphics, tightened the script and added visual cues for every key point.", g: ["#2fb4ff", "#4a1d00"], img: "" },
  { cat: "reels", t: "Product Launch Reel", d: "Fast 30-second cut with beat-matched transitions.", l: "Matched every cut to the music and added kinetic text so the hook lands in the first two seconds.", g: ["#ff6a1a", "#0e3a7a"], img: "" },
  { cat: "reels", t: "Fitness Clip Series", d: "Edited a weekly short-form series with consistent branding.", l: "Created a repeatable template with captions, sound cues and a recognizable opening.", g: ["#3d7bff", "#7a2a00"], img: "" },
  { cat: "reels", t: "Behind the Scenes Shorts", d: "Turned casual footage into punchy, shareable clips.", l: "Trimmed to the strongest moments, added subtitles and reframed everything for vertical.", g: ["#ff8a3d", "#142a5a"], img: "" },
  { cat: "reels", t: "Event Highlight Reel", d: "Packed a full-day event into 45 seconds of energy.", l: "Picked key moments, built momentum with speed ramps and finished with a clear call to action.", g: ["#1fa2ff", "#5a2000"], img: "" },
  { cat: "grading", t: "Cinematic Short Film Grade", d: "Warm and cool contrast grade for a moody, filmic look.", l: "Balanced shots, built a consistent look and finished with subtle grain and highlight roll-off.", g: ["#ff6a1a", "#101a33"], img: "" },
  { cat: "grading", t: "Commercial Sound Design", d: "Layered effects and music to make every cut feel sharp.", l: "Added foley, whooshes and ambience, then mixed levels so dialogue stays clear.", g: ["#2f8bff", "#3a1600"], img: "" },
  { cat: "grading", t: "Music Video Color Pass", d: "Bold stylized color to match the track's mood.", l: "Matched scenes shot at different times and pushed a stylized palette that fits the music.", g: ["#ff8a3d", "#0a2250"], img: "" },
  { cat: "grading", t: "Audio Cleanup & Mix", d: "Removed noise and balanced voice, music and effects.", l: "Cleaned background noise, evened out voice levels and mastered the final mix for web playback.", g: ["#1fa2ff", "#4a1a00"], img: "" },
  /* Samples for the new tabs. Replace or delete them in the Admin Panel. link = live address, tools = comma separated. */
  { cat: "social", t: "Promo Post Series", d: "Designed scroll-stopping promotional posts for social media.", l: "Created the layouts, copy and visuals for a consistent set of promotional posts.", g: ["#ff6a1a", "#2b1a4a"], img: "", link: "", tools: "" },
  { cat: "social", t: "Product Highlight Graphic", d: "Designed a clean graphic that puts the product first.", l: "Built a simple, bold layout with clear text so the offer reads in a second.", g: ["#1f8bff", "#7a2a00"], img: "", link: "", tools: "" },
  { cat: "web", t: "Portfolio Website on GitHub Pages", d: "Built and published a responsive website on GitHub Pages.", l: "Designed, coded and deployed a fast, mobile-friendly site as a personal project.", g: ["#3d7bff", "#4a1d00"], img: "", link: "", tools: "ChatGPT, Claude" },
  { cat: "ai", t: "AI Content Helper Tool", d: "Built a small AI tool that speeds up writing content.", l: "Created and tested a working AI tool with ChatGPT and Claude, and published it online.", g: ["#ff8a3d", "#0e3a7a"], img: "", link: "", tools: "ChatGPT, Claude" }
];

/* About page content. Skill 'v' only sets how far each meter fills (not shown as a number). */
window.SITE.about = {
  lead: "I don't just cut clips together. I build stories people watch to the very end.",
  paras: [
    "I started editing videos six months ago as a hobby, helping a friend edit his YouTube uploads on weekends.",
    "Over time I fell in love with storytelling through editing, sound design and color grading, and I turned it into a full-time career.",
    "What makes me different is that I build a narrative. Every cut, sound and color choice is there to keep the viewer watching until the very end."
  ],
  mission: "My mission is to help creators and brands turn raw, unorganized footage into polished stories that grow their audience.",
  timeline: [
    { t: "Started editing as a hobby", d: "Edited a friend's YouTube uploads on weekends." },
    { t: "First paid client", d: "Turned a weekend hobby into paid work." },
    { t: "Crossed 100 edited videos", d: "Built a repeatable workflow and a stronger eye for pacing." },
    { t: "Started managing full channels", d: "Moved from editing single videos to running channel content end to end." },
    { t: "Reached 300+ videos and 50+ clients", d: "Delivering stories that grow audiences, one project at a time." }
  ],
  experience: [
    { n: "Video Editing", m: "6 months" },
    { n: "Digital Media", m: "6 months" },
    { n: "Web Development", m: "6 months" },
    { n: "AI Expert", m: "6 months" },
    { n: "Sales Representative", m: "1 month" }
  ],
  skills: [
    { n: "Video Editing", v: 95 },
    { n: "Color Grading", v: 85 },
    { n: "Sound Design", v: 85 },
    { n: "Channel Management", v: 80 },
    { n: "Short Form Reels", v: 92 }
  ]
};

/* Services page. p = starting price, u = unit. */
window.SITE.pricing = [
  { i: "film", t: "Video Editing with AI", s: "Fast, polished edits powered by modern AI tools.", d: "Professional editing of YouTube videos and reels, using AI tools for faster turnaround, clean cuts, captions and pacing.", p: "$150", u: "per video" },
  { i: "mega", t: "Digital Marketing & Social Media Management", s: "Content and posting that grows your audience.", d: "Content planning, posting and channel management to grow your reach and engagement on Facebook, Instagram and YouTube.", p: "$300", u: "per month" },
  { i: "code", t: "Web Development", s: "Clean, fast websites that work on every screen.", d: "Modern, responsive websites and portfolios built with HTML, CSS and JavaScript, ready to publish on GitHub Pages or your own hosting.", p: "$200", u: "per project" },
  { i: "ai", t: "AI Tools Creation", s: "Custom AI tools that save you time.", d: "Small, useful web tools built with ChatGPT and Claude, such as text helpers, calculators and generators, published online and ready to use.", p: "$150", u: "per tool" },
  { i: "gear", t: "Automation", s: "Repeat tasks done for you, automatically.", d: "Automated workflows that handle repetitive work such as replies, lead capture, reminders and reporting, so you save hours every week.", p: "$100", u: "per workflow" },
  { i: "chat", t: "AI Chatbots & Agents", s: "Chatbots that answer customers 24/7.", d: "AI chatbots and agents for websites and WhatsApp that answer common questions, collect leads and guide customers to the next step.", p: "$250", u: "per chatbot" },
  { i: "phone", t: "AI Calling Agent", s: "A voice agent that makes and answers calls.", d: "AI voice agents that follow up with leads, confirm appointments and answer common questions by phone, built to your script.", p: "$300", u: "per setup" },
  { i: "up", t: "Sales Representative Services", s: "Clear communication that turns leads into customers.", d: "Client handling, negotiation and follow-up that help turn leads into paying customers.", p: "$100", u: "per month" }
];

/* Contact page. Set endpoint (e.g. a Formspree URL) to send form messages directly; leave empty to open the visitor's email app. */
window.SITE.contact = {
  email: "ahmed.editz@gmail.com",
  whatsapp: "Available on request",
  cv: "assets/Abdul-Razzaq-Mir-CV.pdf",
  endpoint: "",
  social: [
    { n: "Instagram", u: "#", i: "ig" },
    { n: "YouTube", u: "#", i: "yt" },
    { n: "GitHub", u: "https://github.com/Abdulrazzaqmir", i: "gh" }
  ]
};

/* Site-wide settings and editable page text (the Admin Panel edits all of this). */
window.SITE.theme = "charcoal";
window.SITE.profile = "";
window.SITE.chips = ["Video Editing", "Digital Marketing", "Web Development", "Artificial Intelligence", "Sales"];
window.SITE.awards = [
  { t: "300+ videos edited", y: "Milestone", d: "Delivered more than 300 edited videos for creators and brands." },
  { t: "50+ happy clients", y: "Milestone", d: "Built long-term working relationships with clients." },
  { t: "4.9 / 5 average rating", y: "Client reviews", d: "Consistently high ratings for quality and communication." }
];
window.SITE.text = {
  ft_tagline: "Turning raw footage into stories that hook.",
  home_cvBtn: "Download CV", ab_cvBtn: "Download my CV", ct_cvBtn: "Download my CV (PDF)",
  home_hi: "Hi, I'm", home_name: "Abdul-Razzaq Mir", home_title: "Video Editor & Digital Marketing Specialist",
  home_tagline: "Turning raw footage into stories that hook.", home_cta: "View My Work",
  home_servicesTitle: "What I do", home_workTitle: "Featured work", home_workBtn: "View Full Portfolio",
  home_quotesTitle: "Kind words", home_brandsTitle: "Brands I've worked with",
  home_ctaTitle: "Have a project in mind?", home_ctaText: "Tell me what you're making. I'll reply within a day.", home_ctaBtn: "Contact Me",
  pf_title: "My work", pf_intro: "Pick a category to browse projects. Select any card to see more.",
  pf_ctaTitle: "Like what you see?", pf_ctaText: "Let's make your next video the one people share.", pf_ctaBtn: "Contact Me",
  ab_title: "About me", ab_journeyTitle: "My journey", ab_expTitle: "Experience", ab_skillsTitle: "What I do best",
  ab_awardsTitle: "Awards & Achievements", ab_ctaTitle: "Let's build your next story",
  ab_ctaText: "Send me your raw footage and your goals. I'll take it from there.", ab_ctaBtn: "Contact Me",
  sv_title: "Services", sv_intro: "Clear scope, clear starting prices. Final quotes depend on length and complexity.",
  sv_ctaTitle: "Not sure which service fits?", sv_ctaText: "Tell me about your project and I'll recommend the best option.", sv_ctaBtn: "Get a Quote",
  ct_title: "Contact", ct_intro: "Tell me what you're making and I'll get back to you.",
  ct_invite: "Got an editing or channel management project? Send me the details below."
};
