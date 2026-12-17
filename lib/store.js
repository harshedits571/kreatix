import {
  db,
  isFirebaseOnline,
  collection,
  getDocs,
  doc,
  setDoc,
  deleteDoc
} from './firebase';

export const INITIAL_DATA = {
  settings: {
    designerName: "Kreatix",
    title: "YouTube Thumbnail Designer & Creative Strategist",
    heroBadge: "⚡ 400M+ Views Generated",
    heroHeadline: "Thumbnail Strategy That Gets Clicks",
    heroSubhead: "Trusted by Top Creators. Built for Results.",
    totalViews: "400M+",
    avgCtr: "",
    creatorsCount: "50+",
    turnaroundTime: "24-48h",
    razorpayKeyId: "rzp_live_U9dxf2KRgz1RUz",
    callPrice: "₹1,999",
    contactEmail: "contact@kreatix.design",
    instagramUrl: "https://www.instagram.com/aryan_thumbnails/",
    twitterUrl: "https://x.com/aryanthumbnails",
    linkedinUrl: "https://www.linkedin.com/in/aryan-thumbnails-9b7681321/",
    youtubeUrl: "https://youtube.com",
    aboutHeroImage: "/aryan-hero-up.png",
    aboutAvatarImage: "/about/aryan-avatar.jpg",
    aboutWinnerImage: "",
    aboutFeedCard1: "",
    aboutFeedCard2: "",
    aboutFeedCard4: "",
    aboutFeedCard5: "",
    aboutFeedCard6: "",
    aboutFeedCard7: "",
    aboutFeedCard8: ""
  },

  strategyPlans: [
    {
      id: "plan-designer-mentorship",
      badge: "For Designers",
      badgeType: "designer",
      title: "Designer Mentorship Call",
      price: "₹699",
      amount: 699,
      duration: "30 Minutes · 1:1 Call",
      description: "Personalized guidance on thumbnail designing, ideation, composition, improving design skills, portfolio building and getting clients.",
      tagline: "Get clarity and direction to grow as a designer."
    },
    {
      id: "plan-youtube-consultation",
      badge: "For YouTube Creators",
      badgeType: "creator",
      title: "YouTube Packaging Consultation",
      price: "₹999",
      amount: 999,
      duration: "30 Minutes · 1:1 Call",
      description: "Personalized guidance on thumbnail strategy, video packaging, title ideas, CTR analysis and improving your overall YouTube performance.",
      tagline: "Build better packaging and make your videos more clickable."
    }
  ],

  clients: [
    { id: "c1", name: "Mariano Razo", handle: "@MarianoRazo", subs: "49.5M Subs", avatar: "https://yt3.googleusercontent.com/ByseXk4SrXCcKLIf9HGVJ_v3M3t-Kc5FjuQMxFibeTIRrbDx32smFvTS9C-LIhsAA46fRoGCYA=s200-c-k-c0x00ffffff-no-rj" },
    { id: "c2", name: "Professor of How", handle: "@ProfessorOfHow", subs: "16M+ Subs", avatar: "https://yt3.googleusercontent.com/4yiRDsIGxYhM9nOL7ahGO2GWgmkgbdD8HjWNYmWmVrKqX1792M8oQ5rL49-XEelXpo3IJv5NKLM=s200-c-k-c0x00ffffff-no-rj" },
    { id: "c3", name: "Orange Blue", handle: "@OrangeBlue", subs: "2.3M+ Subs", avatar: "https://yt3.googleusercontent.com/Rjz7FcUDiLFJIvJX0_1Jz-tJ-_y2BtPJNFQxRhg3-JKeVTHGdPbmk9yJ0QlCeABjVBDx2gvKlYM=s200-c-k-c0x00ffffff-no-rj" },
    { id: "c4", name: "Océane", handle: "@Oceane", subs: "2.02M Subs", avatar: "https://yt3.googleusercontent.com/jHtkKHNeo5TpVLc4mfNDauOAnZGKI1HQynGlF9zdsZslF6DS67eSW_G_QiEUouJPP0g-mN_mGtE=s200-c-k-c0x00ffffff-no-rj" },
    { id: "c5", name: "Rick Azas", handle: "@RickAzas", subs: "1.30M+ Subs", avatar: "https://yt3.googleusercontent.com/wfAiU6y-Xdqy78G0ldZBLjO5I_eHUZuKufSDbiJCRmLc6Wr7TKGuZeJSPOa4YG38DGLCC3Sc=s200-c-k-c0x00ffffff-no-rj" },
    { id: "c6", name: "The Rose Family", handle: "@TheRoseFamily", subs: "481K Subs", avatar: "https://yt3.googleusercontent.com/FQRHRmKUR2gUVmkHxKycuCH2jVmnzHrNlcHSfXuG01jfFpQxQ4gb9WC_7BHZD9ZhrBi17061lSk=s200-c-k-c0x00ffffff-no-rj" }
  ],

  marqueeRow1: [
    { id: "m1", title: "1 Left in Tokyo Luxury Penthouse", img: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=800&auto=format&fit=crop&q=80" },
    { id: "m2", title: "Is the White House Truly SECURE?", img: "https://images.unsplash.com/photo-1541872703-74c5e44368f9?w=800&auto=format&fit=crop&q=80" },
    { id: "m3", title: "I Escaped 100 Secret Rooms", img: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&auto=format&fit=crop&q=80" },
    { id: "m4", title: "Inside Nintendo World After Dark", img: "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=800&auto=format&fit=crop&q=80" },
    { id: "m5", title: "The $10,000,000 Island Heist", img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop&q=80" }
  ],
  marqueeRow2: [
    { id: "m6", title: "He Poured Wine on My $50k Proposal", img: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&auto=format&fit=crop&q=80" },
    { id: "m7", title: "Sub Zero vs Scorpion: Final Battle", img: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800&auto=format&fit=crop&q=80" },
    { id: "m8", title: "We Exposed Drake's Fake Entourage", img: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&auto=format&fit=crop&q=80" },
    { id: "m9", title: "Living on Gutter: India's Floating Slum", img: "https://images.unsplash.com/photo-1544717305-2782549b5136?w=800&auto=format&fit=crop&q=80" },
    { id: "m10", title: "Slingshot vs Real Super Mario World", img: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&auto=format&fit=crop&q=80" }
  ],
  marqueeRow3: [
    { id: "m11", title: "My Morning Routine in Kyoto Japan", img: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=800&auto=format&fit=crop&q=80" },
    { id: "m12", title: "Minimalist Coding Setup Tour 2026", img: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&auto=format&fit=crop&q=80" },
    { id: "m13", title: "Worst Mistake in AI Thumbnail Design", img: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&auto=format&fit=crop&q=80" },
    { id: "m14", title: "Quiet Luxury Explained: Secret Wealth", img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&auto=format&fit=crop&q=80" },
    { id: "m15", title: "I Spent 24 Hours in Zero Gravity", img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&auto=format&fit=crop&q=80" }
  ],

  works: [
    {
      id: "w1",
      title: "Inside India's Floating Slum (on gutter...)",
      creator: "KK Create",
      handle: "@KKCreate",
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80",
      views: "9.5M Views",
      category: "Documentary",
      image: "https://images.unsplash.com/photo-1544717305-2782549b5136?w=800&auto=format&fit=crop&q=80",
      ctr: "+19.2%",
      description: "Atmospheric human-centric storytelling thumbnail designed for emotional contrast and high click-through retention."
    },
    {
      id: "w2",
      title: "Inside world's most crowded slum |...",
      creator: "KK Create",
      handle: "@KKCreate",
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80",
      views: "12M Views",
      category: "Documentary",
      image: "https://images.unsplash.com/photo-1509099836639-18ba1795216d?w=800&auto=format&fit=crop&q=80",
      ctr: "+22.5%",
      description: "High-angle claustrophobic perspective creating instant intrigue for documentary audience."
    },
    {
      id: "w3",
      title: "Inside India's TALLEST waste dump! (...",
      creator: "KK Create",
      handle: "@KKCreate",
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80",
      views: "7.4M Views",
      category: "Documentary",
      image: "https://images.unsplash.com/photo-1611288875785-5b89c3eb0d93?w=800&auto=format&fit=crop&q=80",
      ctr: "+17.8%",
      description: "Dramatic mountain scale contrast with solitary human subject."
    },
    {
      id: "w4",
      title: "Inside India's biggest floating city!",
      creator: "KK Create",
      handle: "@KKCreate",
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80",
      views: "4.4M Views",
      category: "Documentary",
      image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&auto=format&fit=crop&q=80",
      ctr: "+16.1%",
      description: "Golden hour glow and intense facial reaction composite."
    },
    {
      id: "w5",
      title: "The Crazy Case of Lawrence Bishnoi",
      creator: "Mohak Mangal",
      handle: "@Mohakmangal",
      avatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150&auto=format&fit=crop&q=80",
      views: "4.7M Views",
      category: "Documentary",
      image: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=800&auto=format&fit=crop&q=80",
      ctr: "+18.9%",
      description: "High tension true-crime dual portrait composition with verified tweet mockup."
    },
    {
      id: "w6",
      title: "Pookie Maharaj Exposed",
      creator: "Mohak Mangal",
      handle: "@Mohakmangal",
      avatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150&auto=format&fit=crop&q=80",
      views: "4.4M Views",
      category: "Documentary",
      image: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=800&auto=format&fit=crop&q=80",
      ctr: "+15.3%",
      description: "Bold parody vs grim reality split face storytelling."
    },
    {
      id: "w7",
      title: "The $10,000 M4 Ultra Apple Studio",
      creator: "Tech Burner",
      handle: "@TechBurner",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
      views: "6.8M Views",
      category: "Tech",
      image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&auto=format&fit=crop&q=80",
      ctr: "+21.4%",
      description: "Vibrant neon lighting, floating hardware breakdown and expressive tech host."
    },
    {
      id: "w8",
      title: "I Survived 7 Days in Sahara Desert",
      creator: "Travel Beyond",
      handle: "@TravelBeyond",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
      views: "8.2M Views",
      category: "Travel",
      image: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?w=800&auto=format&fit=crop&q=80",
      ctr: "+19.0%",
      description: "Scorching desert mirage colors with extreme survival urgency cues."
    },
    {
      id: "w9",
      title: "Billionaire Brain Hacks: Neuroscientist on Focus",
      creator: "Mindset Talks",
      handle: "@MindsetTalks",
      avatar: "https://images.unsplash.com/photo-1628157582853-a796fa650a6a?w=150&auto=format&fit=crop&q=80",
      views: "5.1M Views",
      category: "Podcast/Interviews",
      image: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=800&auto=format&fit=crop&q=80",
      ctr: "+18.7%",
      description: "High-contrast split screen with neural glow graphic element."
    },
    {
      id: "w10",
      title: "Darkest Secret of YouTube India (104 Cr Scam)",
      creator: "Mohak Mangal",
      handle: "@Mohakmangal",
      avatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150&auto=format&fit=crop&q=80",
      views: "6.2M Views",
      category: "Documentary",
      image: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=800&auto=format&fit=crop&q=80",
      ctr: "+20.1%",
      description: "Investigation thumbnail featuring SEBI court breakdown and emotional reaction framing."
    },
    {
      id: "w11",
      title: "Aasaram Bapu Exposed: Secret Files",
      creator: "Mohak Mangal",
      handle: "@Mohakmangal",
      avatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150&auto=format&fit=crop&q=80",
      views: "5.1M Views",
      category: "Documentary",
      image: "https://images.unsplash.com/photo-1576767572996-22e3796d11e7?w=800&auto=format&fit=crop&q=80",
      ctr: "+17.4%",
      description: "Mysterious folder reveal visual metaphor with intense contrasting character angles."
    },
    {
      id: "w12",
      title: "Mumbai Local: India's Deadliest Train (51000+ Deaths)",
      creator: "Mohak Mangal",
      handle: "@Mohakmangal",
      avatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150&auto=format&fit=crop&q=80",
      views: "9.8M Views",
      category: "Documentary",
      image: "https://images.unsplash.com/photo-1509099836639-18ba1795216d?w=800&auto=format&fit=crop&q=80",
      ctr: "+23.8%",
      description: "Bold red danger counter metric overlay paired with real moving train perspective."
    }
  ],

  beforeAfter: [
    {
      id: "ba1",
      title: "Buried Alive in Sandstorm Escape",
      category: "Challenge / Survival",
      beforeImg: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800&auto=format&fit=crop&q=80",
      afterImg: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=800&auto=format&fit=crop&q=80"
    },
    {
      id: "ba2",
      title: "$50 to $21,873 Trading Strategy",
      category: "Finance / Crypto",
      beforeImg: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&auto=format&fit=crop&q=80",
      afterImg: "https://images.unsplash.com/photo-1642543492481-44e81e3914a7?w=800&auto=format&fit=crop&q=80"
    },
    {
      id: "ba3",
      title: "Subway Train vs Spider-Man Armor",
      category: "Entertainment",
      beforeImg: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&auto=format&fit=crop&q=80",
      afterImg: "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=800&auto=format&fit=crop&q=80"
    },
    {
      id: "ba4",
      title: "Midnight Car Chase: Backrooms Monster",
      category: "Horror / Gaming",
      beforeImg: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=800&auto=format&fit=crop&q=80",
      afterImg: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&auto=format&fit=crop&q=80"
    },
    {
      id: "ba5",
      title: "Flaming Skull Curse Myth Explained",
      category: "Documentary",
      beforeImg: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&auto=format&fit=crop&q=80",
      afterImg: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop&q=80"
    },
    {
      id: "ba6",
      title: "The Secret Hierarchy of Shadow Wealth",
      category: "Documentary / Secrets",
      beforeImg: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=800&auto=format&fit=crop&q=80",
      afterImg: "https://images.unsplash.com/photo-1541872703-74c5e44368f9?w=800&auto=format&fit=crop&q=80"
    }
  ],

  testimonials: [
    {
      id: "t1",
      author: "Mariano Razo",
      channel: "49.5M Subscribers",
      avatar: "https://yt3.googleusercontent.com/ByseXk4SrXCcKLIf9HGVJ_v3M3t-Kc5FjuQMxFibeTIRrbDx32smFvTS9C-LIhsAA46fRoGCYA=s200-c-k-c0x00ffffff-no-rj",
      rating: 5,
      text: "I’ve worked with several thumbnail designers before, but coming up with fresh concepts was always a challenge. I often had to think of ideas myself. Since working with Aryan and Team Kreatix, that’s no longer a concern. They consistently bring fresh, creative ideas to the table, and the concepts are always on point."
    },
    {
      id: "t2",
      author: "Professor of How",
      channel: "16M+ Subscribers",
      avatar: "https://yt3.googleusercontent.com/4yiRDsIGxYhM9nOL7ahGO2GWgmkgbdD8HjWNYmWmVrKqX1792M8oQ5rL49-XEelXpo3IJv5NKLM=s200-c-k-c0x00ffffff-no-rj",
      rating: 5,
      text: "One thing I really appreciate about working with Aryan is that I never feel like I'm managing the design process myself. He understands the kind of content I make and brings ideas that actually fit my videos. It feels more like having a creative partner than just hiring someone to make thumbnails."
    },
    {
      id: "t3",
      author: "Rick Azas",
      channel: "1.30M+ Subscribers",
      avatar: "https://yt3.googleusercontent.com/wfAiU6y-Xdqy78G0ldZBLjO5I_eHUZuKufSDbiJCRmLc6Wr7TKGuZeJSPOa4YG38DGLCC3Sc=s200-c-k-c0x00ffffff-no-rj",
      rating: 5,
      text: "Honestly, the biggest difference has been how easy the whole experience feels. I can share the video topic, explain what I'm going for, and trust the team to take it forward. The communication is straightforward, feedback is handled well, and I don't have to turn every thumbnail into a separate project to manage."
    },
    {
      id: "t4",
      author: "Orange Blue",
      channel: "2.3M+ Subscribers",
      avatar: "https://yt3.googleusercontent.com/Rjz7FcUDiLFJIvJX0_1Jz-tJ-_y2BtPJNFQxRhg3-JKeVTHGdPbmk9yJ0QlCeABjVBDx2gvKlYM=s200-c-k-c0x00ffffff-no-rj",
      rating: 5,
      text: "I initially came to Aryan looking for better thumbnails, but I've also come to value the thinking behind them. He doesn't just take my brief and execute it exactly as given. He suggests different angles, questions ideas when needed, and helps me explore concepts I probably wouldn't have thought of myself."
    },
    {
      id: "t5",
      author: "The Rose Family",
      channel: "481K Subscribers",
      avatar: "https://yt3.googleusercontent.com/FQRHRmKUR2gUVmkHxKycuCH2jVmnzHrNlcHSfXuG01jfFpQxQ4gb9WC_7BHZD9ZhrBi17061lSk=s200-c-k-c0x00ffffff-no-rj",
      rating: 5,
      text: "When you’re uploading videos regularly, you need people you can rely on without constantly following up. That’s been one of the best parts of working with Team Kreatix. The communication is easy, the workflow is organized, and I know the thumbnail side of things is being taken care of."
    },
    {
      id: "t6",
      author: "Océane",
      channel: "2.02M Subscribers",
      avatar: "https://yt3.googleusercontent.com/jHtkKHNeo5TpVLc4mfNDauOAnZGKI1HQynGlF9zdsZslF6DS67eSW_G_QiEUouJPP0g-mN_mGtE=s200-c-k-c0x00ffffff-no-rj",
      rating: 5,
      text: "What stood out to me was how quickly Aryan understood the kind of look and feel I wanted for my channel. I don't have to explain every little detail or keep asking for changes. He gets the direction, adds his own creative input, and usually comes back with something that feels right for the video."
    }
  ],

  faqs: [
    {
      id: "f1",
      question: "What is your typical turnaround time for a thumbnail?",
      answer: "Standard turnaround is 24 to 48 hours. For urgent same-day uploads, priority rush turnaround (under 12 hours) is available upon request."
    },
    {
      id: "f2",
      question: "How many thumbnail concepts and revisions do I get?",
      answer: "Each project includes  sketches/wireframes based on your video brief. Once you select your favorite concept, you get unlimited fine-tuning revisions until 100% satisfied."
    },
    {
      id: "f3",
      question: "Do you have any offer for A/B testing?",
      answer: "Yeah, I offer 3 thumbnails with totally 3 different concepts. We have a package for that."
    }
  ],

  featuredSpotlights: [
    {
      id: "spotlight-1",
      creator: "Kavya Karnatac",
      handle: "@KKCreate",
      subscribers: "2.4M Subscribers",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
      niche: "Investigative Documentaries",
      title: "Inside India's TALLEST waste dump! (we were beaten 😢)",
      thumbnail: "https://images.unsplash.com/photo-1611288875785-5b89c3eb0d93?w=1200&auto=format&fit=crop&q=80",
      tag: "Documentary",
      views: "7.0M",
      ctrBoost: "+24.5% CTR",
      rank: "Rank #1 Suggested",
      strategyHeadline: "High-contrast visual tension paired with curiosity-driven facial framing",
      strategyPoints: [
        "Extracted high emotional facial expression with custom color grading to pop on dark mode feeds.",
        "Simplified visual hierarchy to 2 focal points: subject emotion + massive environmental scale.",
        "Resulted in 4.2x higher suggested video impressions within the first 48 hours."
      ]
    },
    {
      id: "spotlight-2",
      creator: "Mohak Mangal",
      handle: "@Mohakmangal",
      subscribers: "3.8M Subscribers",
      avatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150&auto=format&fit=crop&q=80",
      niche: "Current Affairs & Deep Dives",
      title: "The Lawrence Bishnoi Crime Network Explained",
      thumbnail: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=1200&auto=format&fit=crop&q=80",
      tag: "True Crime / Analysis",
      views: "4.7M",
      ctrBoost: "+18.4% CTR",
      rank: "Best Launch Q4",
      strategyHeadline: "Dark cinematic lighting with recognizable storytelling iconography",
      strategyPoints: [
        "Custom vector map overlay integrated with dramatic dual-tone lighting to signal geopolitical gravity.",
        "Zero clutter typography: let the visual intrigue do 100% of the conversion work.",
        "Average view duration increased by 2:15m due to strong packaging alignment with intro hook."
      ]
    },
    {
      id: "spotlight-3",
      creator: "Tech Burner",
      handle: "@TechBurner",
      subscribers: "11.2M Subscribers",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
      niche: "Tech & Entertainment",
      title: "M4 Ultra Mac Studio vs $10,000 Custom PC Rig",
      thumbnail: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&auto=format&fit=crop&q=80",
      tag: "Tech Review",
      views: "3.8M",
      ctrBoost: "+16.1% CTR",
      rank: "Trending #4 Tech",
      strategyHeadline: "Extreme product contrast & dynamic rim lighting for maximum feed punch",
      strategyPoints: [
        "3D product isolation with neon cyan/magenta backlighting to create maximum depth on mobile screens.",
        "Optimized for 1.5-second feed scan time: immediate visual clarity on 1080p and mobile feeds.",
        "Generated 740K views in the first 24 hours alone, trending #4 in YouTube Tech."
      ]
    }
  ],

  caseStudies: [
    {
      id: "cs-kavya",
      creator: "Kavya Karnatac",
      subscribers: "2.4M Subscribers",
      niche: "Documentaries",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
      chatMessage1: "Aanchal's talent for creating thumbnails is incredible. She just gets the vibe we're going for, often delivering designs that are even better than what we imagined. Since we started working with her, our engagement has visibly improved, especially with the fresh visual style she's brought to our documentary videos. Her thumbnails feel clean, clickable, and grab attention instantly.",
      chatMessage2: "Thanks to her, our content not only looks more professional but also feels more 'us'!",
      chatTime: "11:42 AM • WhatsApp",
      videoTitle: "Inside India's TALLEST waste dump! (we were beaten 😢)",
      videoViews: "7M views",
      videoTimeAgo: "4 months ago",
      videoThumbnail: "https://images.unsplash.com/photo-1611288875785-5b89c3eb0d93?w=800&auto=format&fit=crop&q=80",
      videoDuration: "20:00",
      badgeGreen: "+24.5% CTR Surge",
      badgeBlue: "Rank #1 on Suggested",
      videos: [
        {
          id: "v-k1",
          title: "Inside India's TALLEST waste dump! (we were beaten 😢)",
          views: "7.0M views",
          timeAgo: "4 months ago",
          thumbnail: "https://images.unsplash.com/photo-1611288875785-5b89c3eb0d93?w=800&auto=format&fit=crop&q=80",
          duration: "20:00",
          badgeGreen: "+24.5% CTR Surge",
          badgeBlue: "Rank #1 on Suggested"
        },
        {
          id: "v-k2",
          title: "The Illegal Sand Mafia Ruling River Basins Exposed",
          views: "5.4M views",
          timeAgo: "6 months ago",
          thumbnail: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800&auto=format&fit=crop&q=80",
          duration: "18:25",
          badgeGreen: "+21.2% CTR Surge",
          badgeBlue: "Top 1% Suggested"
        },
        {
          id: "v-k3",
          title: "48 Hours Inside Asia's Most Guarded Abandoned Fortress",
          views: "8.1M views",
          timeAgo: "2 months ago",
          thumbnail: "https://images.unsplash.com/photo-1509099836639-18ba1795216d?w=800&auto=format&fit=crop&q=80",
          duration: "24:10",
          badgeGreen: "+29.0% CTR Surge",
          badgeBlue: "Trending #1 Documentaries"
        }
      ]
    },
    {
      id: "cs-mohak",
      creator: "Mohak Mangal",
      subscribers: "3.8M Subscribers",
      niche: "Current Affairs",
      avatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150&auto=format&fit=crop&q=80",
      chatMessage1: "Aanchal has been a reliable asset to my team. She's incredibly creative, growth driven, and constantly pushes boundaries to elevate our work. What sets her apart is her ability to take feedback openly while confidently challenging ideas when needed. Every time I ask for something, she brings logic and a strategic perspective to every decision.",
      chatMessage2: "CTR consistently remains in our top percentile whenever she packages our headline deep dives.",
      chatTime: "4:20 PM • WhatsApp",
      videoTitle: "The Lawrence Bishnoi Crime Network Explained",
      videoViews: "4.7M views",
      videoTimeAgo: "3 months ago",
      videoThumbnail: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800&auto=format&fit=crop&q=80",
      videoDuration: "22:10",
      badgeGreen: "+18.4% CTR Surge",
      badgeBlue: "Best Launch Q4",
      videos: [
        {
          id: "v-m1",
          title: "The Lawrence Bishnoi Crime Network Explained",
          views: "4.7M views",
          timeAgo: "3 months ago",
          thumbnail: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800&auto=format&fit=crop&q=80",
          duration: "22:10",
          badgeGreen: "+18.4% CTR Surge",
          badgeBlue: "Best Launch Q4"
        },
        {
          id: "v-m2",
          title: "Why Indian Cities Are Running Out of Water So Fast?",
          views: "4.1M views",
          timeAgo: "5 months ago",
          thumbnail: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&auto=format&fit=crop&q=80",
          duration: "19:45",
          badgeGreen: "+22.6% CTR Surge",
          badgeBlue: "High Retention Packaging"
        },
        {
          id: "v-m3",
          title: "The Dark Business of Coaching Hubs",
          views: "5.3M views",
          timeAgo: "1 month ago",
          thumbnail: "https://images.unsplash.com/photo-1611288875785-5b89c3eb0d93?w=800&auto=format&fit=crop&q=80",
          duration: "25:30",
          badgeGreen: "+25.1% CTR Surge",
          badgeBlue: "Rank #1 Trending"
        }
      ]
    },
    {
      id: "cs-techburner",
      creator: "Tech Burner",
      subscribers: "11.2M Subscribers",
      niche: "Tech & Entertainment",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
      chatMessage1: "Working with Aryan on our thumbnail packaging made a massive difference to our day-one impressions. Thumbnails pop with insane clarity even on tiny mobile screens!",
      chatMessage2: "The 3D isolation and rim lighting hooks viewer curiosity instantly before they even read the title.",
      chatTime: "6:15 PM • WhatsApp",
      videoTitle: "M4 Ultra Mac Studio vs $10,000 Custom PC Rig",
      videoViews: "3.8M views",
      videoTimeAgo: "1 month ago",
      videoThumbnail: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&auto=format&fit=crop&q=80",
      videoDuration: "15:22",
      badgeGreen: "+16.1% CTR Surge",
      badgeBlue: "Trending #4 Tech",
      videos: [
        {
          id: "v-tb1",
          title: "M4 Ultra Mac Studio vs $10,000 Custom PC Rig",
          views: "3.8M views",
          timeAgo: "1 month ago",
          thumbnail: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&auto=format&fit=crop&q=80",
          duration: "15:22",
          badgeGreen: "+16.1% CTR Surge",
          badgeBlue: "Trending #4 Tech"
        },
        {
          id: "v-tb2",
          title: "I Tested Every Flagship Smartphone in 2026!",
          views: "4.9M views",
          timeAgo: "2 months ago",
          thumbnail: "https://images.unsplash.com/photo-1509099836639-18ba1795216d?w=800&auto=format&fit=crop&q=80",
          duration: "17:50",
          badgeGreen: "+23.8% CTR Surge",
          badgeBlue: "Rank #1 Feed"
        }
      ]
    },
    {
      id: "cs-professor",
      creator: "Professor of How",
      subscribers: "16M+ Subs",
      niche: "Science & Education",
      avatar: "https://yt3.googleusercontent.com/4yiRDsIGxYhM9nOL7ahGO2GWgmkgbdD8HjWNYmWmVrKqX1792M8oQ5rL49-XEelXpo3IJv5NKLM=s200-c-k-c0x00ffffff-no-rj",
      chatMessage1: "One thing I really appreciate about working with Aryan is that I never feel like I'm managing the design process myself. He understands the kind of content I make and brings ideas that actually fit my videos.",
      chatMessage2: "He consistently brings fresh, creative ideas to the table, and the concepts are always on point.",
      chatTime: "2:45 PM • WhatsApp",
      videoTitle: "How Does Your Brain Actually Store Memories?",
      videoViews: "2.9M views",
      videoTimeAgo: "2 months ago",
      videoThumbnail: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&auto=format&fit=crop&q=80",
      videoDuration: "12:40",
      badgeGreen: "+26.0% CTR Surge",
      badgeBlue: "Rank #1 Suggested",
      videos: [
        {
          id: "v-ph1",
          title: "How Does Your Brain Actually Store Memories?",
          views: "2.9M views",
          timeAgo: "2 months ago",
          thumbnail: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&auto=format&fit=crop&q=80",
          duration: "12:40",
          badgeGreen: "+26.0% CTR Surge",
          badgeBlue: "Rank #1 Suggested"
        },
        {
          id: "v-ph2",
          title: "What Happens When You Fall Into a Black Hole?",
          views: "3.7M views",
          timeAgo: "4 months ago",
          thumbnail: "https://images.unsplash.com/photo-1611288875785-5b89c3eb0d93?w=800&auto=format&fit=crop&q=80",
          duration: "14:15",
          badgeGreen: "+24.2% CTR Surge",
          badgeBlue: "Top Performing Q3"
        }
      ]
    },
    {
      id: "cs-rick",
      creator: "Rick Azas",
      subscribers: "1.30M+ Subs",
      niche: "Entertainment & Comedy",
      avatar: "https://yt3.googleusercontent.com/tHqX9H8qG-477k7tH_GjH05QyVfVp92Z4wQ7L31_c32A=s200-c-k-c0x00ffffff-no-rj",
      chatMessage1: "Fast turnarounds, insane eye for facial framing, and zero back-and-forth headache. Best investment for our channel growth.",
      chatMessage2: "Our CTR went up 19% in the first 30 days after standardizing with their thumbnails.",
      chatTime: "8:10 PM • WhatsApp",
      videoTitle: "24 Hours Trapped in an Underground Maze!",
      videoViews: "2.8M views",
      videoTimeAgo: "1 month ago",
      videoThumbnail: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800&auto=format&fit=crop&q=80",
      videoDuration: "16:30",
      badgeGreen: "+19.5% CTR Surge",
      badgeBlue: "Viral Pick",
      videos: [
        {
          id: "v-ra1",
          title: "24 Hours Trapped in an Underground Maze!",
          views: "2.8M views",
          timeAgo: "1 month ago",
          thumbnail: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800&auto=format&fit=crop&q=80",
          duration: "16:30",
          badgeGreen: "+19.5% CTR Surge",
          badgeBlue: "Viral Pick"
        },
        {
          id: "v-ra2",
          title: "Extreme Hide and Seek in World's Biggest Superstore",
          views: "3.2M views",
          timeAgo: "3 months ago",
          thumbnail: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&auto=format&fit=crop&q=80",
          duration: "21:10",
          badgeGreen: "+22.1% CTR Surge",
          badgeBlue: "Trending #3"
        }
      ]
    }
  ],

  bookings: [
    {
      id: "b1",
      creatorName: "Aman Gupta",
      email: "aman@creator.com",
      channelUrl: "https://youtube.com/@amangupta",
      topic: "Documentary CTR audit & 5 video package review",
      preferredDate: "2026-09-15",
      preferredTime: "18:00 IST",
      status: "Scheduled",
      paymentStatus: "Completed",
      amount: "₹1,999",
      createdAt: new Date().toISOString()
    }
  ]
};

const LOCAL_STORAGE_KEY = "aryan_nextjs_portfolio_data_v3";

class NextDataStore {
  constructor() {
    this.data = JSON.parse(JSON.stringify(INITIAL_DATA));
  }

  loadLocal() {
    if (typeof window === 'undefined') return this.data;
    try {
      const cached = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached);
        this.data = { ...INITIAL_DATA, ...parsed, settings: { ...INITIAL_DATA.settings, ...(parsed.settings || {}) } };
        if (!this.data.settings.razorpayKeyId || this.data.settings.razorpayKeyId.includes('placeholder')) {
          this.data.settings.razorpayKeyId = INITIAL_DATA.settings.razorpayKeyId;
        }
        const deletedMap = parsed.deletedIds || {};

        const restoreMissingDefaults = (key, legacyDeletedKey) => {
          const defaults = INITIAL_DATA[key] || [];
          if (!Array.isArray(parsed[key]) || parsed[key].length === 0) {
            this.data[key] = [...defaults];
            return;
          }
          const deletedSet = new Set([
            ...(deletedMap[key] || []),
            ...(legacyDeletedKey ? (parsed[legacyDeletedKey] || []) : [])
          ]);
          defaults.forEach(defItem => {
            if (!deletedSet.has(defItem.id) && !this.data[key].some(item => item.id === defItem.id)) {
              this.data[key].push(defItem);
            }
          });
        };

        restoreMissingDefaults('testimonials', 'deletedTestimonialIds');
        restoreMissingDefaults('clients', 'deletedClientIds');
        restoreMissingDefaults('caseStudies');
        restoreMissingDefaults('strategyPlans');
        restoreMissingDefaults('faqs');
        restoreMissingDefaults('featuredSpotlights');
      }
    } catch (e) { }
    return this.data;
  }

  async _markDeleted(colName, id) {
    if (!this.data.deletedIds) this.data.deletedIds = {};
    if (!Array.isArray(this.data.deletedIds[colName])) this.data.deletedIds[colName] = [];
    if (!this.data.deletedIds[colName].includes(id)) {
      this.data.deletedIds[colName].push(id);
    }
    this.saveLocal();
    if (isFirebaseOnline && db) {
      try {
        await setDoc(doc(db, "settings", "deletedIds"), this._cleanForFirestore(this.data.deletedIds));
      } catch (e) {
        console.error("Firestore _markDeleted error:", e);
      }
    }
  }

  async saveMarqueeRows() {
    this.saveLocal();
    if (isFirebaseOnline && db) {
      try {
        await setDoc(
          doc(db, "settings", "marquee"),
          this._cleanForFirestore({
            marqueeRow1: this.data.marqueeRow1 || [],
            marqueeRow2: this.data.marqueeRow2 || [],
            marqueeRow3: this.data.marqueeRow3 || [],
          })
        );
      } catch (e) {
        console.error("Firestore saveMarqueeRows error:", e);
      }
    }
  }

  _cleanForFirestore(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  saveLocal() {
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(this.data));
      } catch (e) { }
    }
  }

  async syncFirestore() {
    if (!isFirebaseOnline || !db) return;
    if (this._syncPromise) return this._syncPromise;

    this._syncPromise = (async () => {
      try {
        const collectionsToSync = ['works', 'beforeAfter', 'testimonials', 'faqs', 'bookings', 'clients', 'strategyPlans', 'featuredSpotlights', 'caseStudies'];
        const mergeByIdCollections = new Set(['works', 'beforeAfter', 'testimonials', 'faqs', 'bookings', 'clients', 'strategyPlans', 'featuredSpotlights', 'caseStudies']);

        // Fetch settings + all 9 collections IN PARALLEL (~0.5s instead of 5-6s)
        const [settingsSnap, ...collectionSnaps] = await Promise.all([
          getDocs(collection(db, 'settings')),
          ...collectionsToSync.map(colName => getDocs(collection(db, colName))),
        ]);

        // 1. Apply settings, global deletedIds, and marquee rows first
        if (!settingsSnap.empty) {
          settingsSnap.forEach(docSnap => {
            if (docSnap.id === 'global') {
              this.data.settings = { ...INITIAL_DATA.settings, ...this.data.settings, ...docSnap.data() };
            } else if (docSnap.id === 'deletedIds') {
              const remoteDeleted = docSnap.data() || {};
              const mergedDeleted = { ...(this.data.deletedIds || {}) };
              Object.keys(remoteDeleted).forEach(col => {
                const combined = new Set([...(mergedDeleted[col] || []), ...(remoteDeleted[col] || [])]);
                mergedDeleted[col] = Array.from(combined);
              });
              this.data.deletedIds = mergedDeleted;
            } else if (docSnap.id === 'marquee') {
              const m = docSnap.data() || {};
              if (Array.isArray(m.marqueeRow1)) this.data.marqueeRow1 = m.marqueeRow1;
              if (Array.isArray(m.marqueeRow2)) this.data.marqueeRow2 = m.marqueeRow2;
              if (Array.isArray(m.marqueeRow3)) this.data.marqueeRow3 = m.marqueeRow3;
            }
          });
        }

        const deletedMap = this.data.deletedIds || {};

        // 2. Apply all collection snapshots
        collectionsToSync.forEach((colName, idx) => {
          const snapshot = collectionSnaps[idx];
          const deletedSet = new Set(deletedMap[colName] || []);
          if (!snapshot.empty) {
            const items = [];
            snapshot.forEach(docSnap => items.push({ id: docSnap.id, ...docSnap.data() }));
            if (mergeByIdCollections.has(colName)) {
              const baseList = Array.isArray(this.data[colName]) ? [...this.data[colName]] : [];
              items.forEach(remoteItem => {
                if (deletedSet.has(remoteItem.id)) return;
                const existingIdx = baseList.findIndex(localItem => localItem.id === remoteItem.id);
                if (existingIdx !== -1) baseList[existingIdx] = remoteItem;
                else baseList.push(remoteItem);
              });
              this.data[colName] = baseList.filter(item => !deletedSet.has(item.id));
            } else {
              this.data[colName] = items.filter(item => !deletedSet.has(item.id));
            }
          } else if (Array.isArray(this.data[colName])) {
            this.data[colName] = this.data[colName].filter(item => !deletedSet.has(item.id));
          }
        });

        // Sort bookings newest-first so latest confirmed payments appear at the top
        if (Array.isArray(this.data.bookings)) {
          this.data.bookings.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
        }
        this.saveLocal();
      } catch (e) {
        console.warn("Firestore sync error:", e?.message);
      } finally {
        this._syncPromise = null;
      }
    })();

    return this._syncPromise;
  }

  getSnapshot() {
    return this.loadLocal();
  }

  async addWork(work) {
    const id = "w_" + Date.now();
    const item = { id, ...work };
    this.data.works.unshift(item);
    this.saveLocal();
    if (isFirebaseOnline && db) {
      try { await setDoc(doc(db, "works", id), this._cleanForFirestore(item)); } catch (e) { console.error("Firestore addWork error:", e); }
    }
    return item;
  }

  async deleteWork(id) {
    this.data.works = this.data.works.filter(w => w.id !== id);
    await this._markDeleted('works', id);
    this.saveLocal();
    if (isFirebaseOnline && db) {
      try { await deleteDoc(doc(db, "works", id)); } catch (e) { console.error("Firestore deleteWork error:", e); }
    }
  }

  async addBeforeAfter(item) {
    const id = "ba_" + Date.now();
    const newItem = { id, ...item };
    this.data.beforeAfter.unshift(newItem);
    this.saveLocal();
    if (isFirebaseOnline && db) {
      try { await setDoc(doc(db, "beforeAfter", id), this._cleanForFirestore(newItem)); } catch (e) { console.error("Firestore addBeforeAfter error:", e); }
    }
    return newItem;
  }

  async deleteBeforeAfter(id) {
    this.data.beforeAfter = this.data.beforeAfter.filter(b => b.id !== id);
    await this._markDeleted('beforeAfter', id);
    this.saveLocal();
    if (isFirebaseOnline && db) {
      try { await deleteDoc(doc(db, "beforeAfter", id)); } catch (e) { console.error("Firestore deleteBeforeAfter error:", e); }
    }
  }

  async updateBeforeAfter(id, updatedFields) {
    if (!this.data.beforeAfter) this.data.beforeAfter = [...INITIAL_DATA.beforeAfter];
    const index = this.data.beforeAfter.findIndex(b => b.id === id);
    if (index !== -1) {
      this.data.beforeAfter[index] = { ...this.data.beforeAfter[index], ...updatedFields };
      this.saveLocal();
      if (isFirebaseOnline && db) {
        try { await setDoc(doc(db, "beforeAfter", id), this._cleanForFirestore(this.data.beforeAfter[index])); } catch (e) { console.error("Firestore updateBeforeAfter error:", e); }
      }
    }
  }

  async addBooking(booking) {
    this.loadLocal();
    if (!Array.isArray(this.data.bookings)) this.data.bookings = [];
    if (booking?.paymentId) {
      const existing = this.data.bookings.find((b) => b.paymentId === booking.paymentId);
      if (existing) return existing;
    }
    const id = booking?.paymentId ? `book_${booking.paymentId}` : `book_${Date.now()}`;
    const item = {
      id,
      ...booking,
      createdAt: new Date().toISOString(),
      status: booking.status || "New",
      paymentStatus: booking.paymentStatus || "Completed"
    };
    this.data.bookings.unshift(item);
    this.saveLocal();
    if (isFirebaseOnline && db) {
      try { await setDoc(doc(db, "bookings", id), this._cleanForFirestore(item)); } catch (e) { console.error("Firestore addBooking error:", e); }
    }
    return item;
  }

  async updateBookingStatus(id, status, paymentStatus) {
    const index = this.data.bookings.findIndex(b => b.id === id);
    if (index !== -1) {
      if (status) this.data.bookings[index].status = status;
      if (paymentStatus) this.data.bookings[index].paymentStatus = paymentStatus;
      this.saveLocal();
      if (isFirebaseOnline && db) {
        try { await setDoc(doc(db, "bookings", id), this._cleanForFirestore(this.data.bookings[index])); } catch (e) { console.error("Firestore updateBookingStatus error:", e); }
      }
    }
  }

  async updateBooking(id, updatedFields) {
    const index = this.data.bookings.findIndex(b => b.id === id);
    if (index !== -1) {
      this.data.bookings[index] = { ...this.data.bookings[index], ...updatedFields };
      this.saveLocal();
      if (isFirebaseOnline && db) {
        try { await setDoc(doc(db, "bookings", id), this._cleanForFirestore(this.data.bookings[index])); } catch (e) { console.error("Firestore updateBooking error:", e); }
      }
    }
  }

  async addStrategyPlan(plan) {
    if (!this.data.strategyPlans) this.data.strategyPlans = [...INITIAL_DATA.strategyPlans];
    const id = "plan_" + Date.now();
    const parsedAmount = Number(String(plan.price || '').replace(/[^0-9.]/g, ''));
    const newItem = {
      id,
      ...plan,
      amount: parsedAmount > 0 ? parsedAmount : (Number(plan.amount) || 999),
    };
    this.data.strategyPlans.push(newItem);
    this.saveLocal();
    if (isFirebaseOnline && db) {
      try { await setDoc(doc(db, "strategyPlans", id), this._cleanForFirestore(newItem)); } catch (e) { console.error("Firestore addStrategyPlan error:", e); }
    }
    return newItem;
  }

  async updateStrategyPlan(id, updatedFields) {
    if (!this.data.strategyPlans) this.data.strategyPlans = [...INITIAL_DATA.strategyPlans];
    const index = this.data.strategyPlans.findIndex(p => p.id === id);
    if (index !== -1) {
      const nextFields = { ...updatedFields };
      if (nextFields.price !== undefined) {
        const parsedAmount = Number(String(nextFields.price).replace(/[^0-9.]/g, ''));
        if (parsedAmount > 0) {
          nextFields.amount = parsedAmount;
        }
      }
      this.data.strategyPlans[index] = { ...this.data.strategyPlans[index], ...nextFields };
      this.saveLocal();
      if (isFirebaseOnline && db) {
        try { await setDoc(doc(db, "strategyPlans", id), this._cleanForFirestore(this.data.strategyPlans[index])); } catch (e) { console.error("Firestore updateStrategyPlan error:", e); }
      }
    }
  }

  async deleteStrategyPlan(id) {
    if (!this.data.strategyPlans) this.data.strategyPlans = [...INITIAL_DATA.strategyPlans];
    this.data.strategyPlans = this.data.strategyPlans.filter(p => p.id !== id);
    await this._markDeleted('strategyPlans', id);
    this.saveLocal();
    if (isFirebaseOnline && db) {
      try { await deleteDoc(doc(db, "strategyPlans", id)); } catch (e) { console.error("Firestore deleteStrategyPlan error:", e); }
    }
  }

  // --- FAQs CRUD ---
  async addFaq(faq) {
    if (!this.data.faqs) this.data.faqs = [...INITIAL_DATA.faqs];
    const id = "f_" + Date.now();
    const newItem = { id, ...faq };
    this.data.faqs.push(newItem);
    this.saveLocal();
    if (isFirebaseOnline && db) {
      try { await setDoc(doc(db, "faqs", id), newItem); } catch (e) { }
    }
    return newItem;
  }

  async updateFaq(id, updatedFields) {
    if (!this.data.faqs) this.data.faqs = [...INITIAL_DATA.faqs];
    const index = this.data.faqs.findIndex(f => f.id === id);
    if (index !== -1) {
      this.data.faqs[index] = { ...this.data.faqs[index], ...updatedFields };
      this.saveLocal();
      if (isFirebaseOnline && db) {
        try { await setDoc(doc(db, "faqs", id), this._cleanForFirestore(this.data.faqs[index])); } catch (e) { console.error("Firestore updateFaq error:", e); }
      }
    }
  }

  async deleteFaq(id) {
    if (!this.data.faqs) this.data.faqs = [...INITIAL_DATA.faqs];
    this.data.faqs = this.data.faqs.filter(f => f.id !== id);
    await this._markDeleted('faqs', id);
    this.saveLocal();
    if (isFirebaseOnline && db) {
      try { await deleteDoc(doc(db, "faqs", id)); } catch (e) { console.error("Firestore deleteFaq error:", e); }
    }
  }

  // --- Clients CRUD ---
  async addClient(client) {
    if (!this.data.clients) this.data.clients = [...INITIAL_DATA.clients];
    const id = "c_" + Date.now();
    const newItem = { id, ...client };
    this.data.clients.push(newItem);
    this.saveLocal();
    if (isFirebaseOnline && db) {
      try { await setDoc(doc(db, "clients", id), newItem); } catch (e) { }
    }
    return newItem;
  }

  async updateClient(id, updatedFields) {
    if (!this.data.clients) this.data.clients = [...INITIAL_DATA.clients];
    const index = this.data.clients.findIndex(c => c.id === id);
    if (index !== -1) {
      this.data.clients[index] = { ...this.data.clients[index], ...updatedFields };
      this.saveLocal();
      if (isFirebaseOnline && db) {
        try { await setDoc(doc(db, "clients", id), this._cleanForFirestore(this.data.clients[index])); } catch (e) { console.error("Firestore updateClient error:", e); }
      }
    }
  }

  async deleteClient(id) {
    if (!this.data.clients) this.data.clients = [...INITIAL_DATA.clients];
    this.data.clients = this.data.clients.filter(c => c.id !== id);
    await this._markDeleted('clients', id);
    this.saveLocal();
    if (isFirebaseOnline && db) {
      try { await deleteDoc(doc(db, "clients", id)); } catch (e) { console.error("Firestore deleteClient error:", e); }
    }
  }

  async updateSettings(newSettings) {
    this.data.settings = { ...this.data.settings, ...newSettings };
    this.saveLocal();
    if (isFirebaseOnline && db) {
      try { await setDoc(doc(db, "settings", "global"), this._cleanForFirestore(this.data.settings)); } catch (e) { console.error("Firestore updateSettings error:", e); }
    }
  }

  // --- Featured Spotlights CRUD ---
  async addFeaturedSpotlight(spotlight) {
    if (!this.data.featuredSpotlights) this.data.featuredSpotlights = [...INITIAL_DATA.featuredSpotlights];
    const id = "spotlight_" + Date.now();
    const newItem = { id, ...spotlight };
    this.data.featuredSpotlights.push(newItem);
    this.saveLocal();
    if (isFirebaseOnline && db) {
      try { await setDoc(doc(db, "featuredSpotlights", id), newItem); } catch (e) { }
    }
    return newItem;
  }

  async updateFeaturedSpotlight(id, updatedFields) {
    if (!this.data.featuredSpotlights) this.data.featuredSpotlights = [...INITIAL_DATA.featuredSpotlights];
    const index = this.data.featuredSpotlights.findIndex(s => s.id === id);
    if (index !== -1) {
      this.data.featuredSpotlights[index] = { ...this.data.featuredSpotlights[index], ...updatedFields };
      this.saveLocal();
      if (isFirebaseOnline && db) {
        try { await setDoc(doc(db, "featuredSpotlights", id), this._cleanForFirestore(this.data.featuredSpotlights[index])); } catch (e) { console.error("Firestore updateFeaturedSpotlight error:", e); }
      }
    }
  }

  async deleteFeaturedSpotlight(id) {
    if (!this.data.featuredSpotlights) this.data.featuredSpotlights = [...INITIAL_DATA.featuredSpotlights];
    this.data.featuredSpotlights = this.data.featuredSpotlights.filter(s => s.id !== id);
    await this._markDeleted('featuredSpotlights', id);
    this.saveLocal();
    if (isFirebaseOnline && db) {
      try { await deleteDoc(doc(db, "featuredSpotlights", id)); } catch (e) { console.error("Firestore deleteFeaturedSpotlight error:", e); }
    }
  }

  // --- Case Studies CRUD ---
  async addCaseStudy(caseStudy) {
    if (!this.data.caseStudies) this.data.caseStudies = [...INITIAL_DATA.caseStudies];
    const id = "cs_" + Date.now();
    const videos = (caseStudy.videos && caseStudy.videos.length > 0)
      ? caseStudy.videos
      : (caseStudy.videoTitle ? [{
          id: 'v_' + Date.now(),
          title: caseStudy.videoTitle,
          thumbnail: caseStudy.videoThumbnail || '',
          views: caseStudy.videoViews || '5M views',
          timeAgo: caseStudy.videoTimeAgo || '3 months ago',
          duration: caseStudy.videoDuration || '18:00',
          badgeGreen: caseStudy.badgeGreen || '+22.5% CTR Surge',
          badgeBlue: caseStudy.badgeBlue || 'Rank #1 on Suggested'
        }] : []);
    const newItem = { id, ...caseStudy, videos };
    this.data.caseStudies.push(newItem);
    this.saveLocal();
    if (isFirebaseOnline && db) {
      try { await setDoc(doc(db, "caseStudies", id), newItem); } catch (e) { }
    }
    return newItem;
  }

  async updateCaseStudy(id, updatedFields) {
    if (!this.data.caseStudies) this.data.caseStudies = [...INITIAL_DATA.caseStudies];
    const index = this.data.caseStudies.findIndex(c => c.id === id);
    if (index !== -1) {
      this.data.caseStudies[index] = { ...this.data.caseStudies[index], ...updatedFields };
      this.saveLocal();
      if (isFirebaseOnline && db) {
        try { await setDoc(doc(db, "caseStudies", id), this._cleanForFirestore(this.data.caseStudies[index])); } catch (e) { console.error("Firestore updateCaseStudy error:", e); }
      }
    }
  }

  async deleteCaseStudy(id) {
    if (!this.data.caseStudies) this.data.caseStudies = [...INITIAL_DATA.caseStudies];
    this.data.caseStudies = this.data.caseStudies.filter(c => c.id !== id);
    await this._markDeleted('caseStudies', id);
    this.saveLocal();
    if (isFirebaseOnline && db) {
      try { await deleteDoc(doc(db, "caseStudies", id)); } catch (e) { console.error("Firestore deleteCaseStudy error:", e); }
    }
  }

  // --- Testimonials CRUD ---
  async addTestimonial(testimonial) {
    if (!this.data.testimonials) this.data.testimonials = [...INITIAL_DATA.testimonials];
    const id = "t_" + Date.now();
    const newItem = { id, rating: 5, ...testimonial };
    this.data.testimonials.push(newItem);
    this.saveLocal();
    if (isFirebaseOnline && db) {
      try { await setDoc(doc(db, "testimonials", id), this._cleanForFirestore(newItem)); } catch (e) { console.error("Firestore addTestimonial error:", e); }
    }
    return newItem;
  }

  async updateTestimonial(id, updatedFields) {
    if (!this.data.testimonials) this.data.testimonials = [...INITIAL_DATA.testimonials];
    const index = this.data.testimonials.findIndex(t => t.id === id);
    if (index !== -1) {
      this.data.testimonials[index] = { ...this.data.testimonials[index], ...updatedFields };
      this.saveLocal();
      if (isFirebaseOnline && db) {
        try { await setDoc(doc(db, "testimonials", id), this._cleanForFirestore(this.data.testimonials[index])); } catch (e) { console.error("Firestore updateTestimonial error:", e); }
      }
    }
  }

  async deleteTestimonial(id) {
    if (!this.data.testimonials) this.data.testimonials = [...INITIAL_DATA.testimonials];
    this.data.testimonials = this.data.testimonials.filter(t => t.id !== id);
    await this._markDeleted('testimonials', id);
    this.saveLocal();
    if (isFirebaseOnline && db) {
      try { await deleteDoc(doc(db, "testimonials", id)); } catch (e) { console.error("Firestore deleteTestimonial error:", e); }
    }
  }
}

export const nextStore = new NextDataStore();
