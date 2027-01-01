// All of the site's content lives here, so the pages only deal with layout.

export const profile = {
  name: "Azim Usmanov",
  greeting: "Nice to meet you. I'm",
  tagline: "Computer Engineering @ Northwestern University. Minor in Machine Learning.",
  about:
    "I'm a computer engineering student at Northwestern University, pursuing a minor in Machine Learning through the McCormick MLDS program. I'm interested in software development, embedded systems, and IoT devices. My coursework focuses on the intersection of software and hardware — an area I want to continue growing in academically and professionally.",
  outside:
    "I enjoy playing and watching basketball, producing music, playing guitar, and sailing.",
  currently:
    "Senior at Northwestern University, studying Computer Engineering with a minor in Machine Learning.",
  next: "BCG X (forward deployed AI engineering)",
  previously: [
    "EMC National Life (software engineering)",
    "BriteCo (software engineering)",
    "ComEd (software engineering)",
    "Sensify (software engineering)",
    "Outlier (LLM QA)",
  ],
};

export const links = {
  email: "azimusmanov2027@u.northwestern.edu",
  github: "https://github.com/azimusmanov",
  linkedin: "https://www.linkedin.com/in/azimusmanov77/",
  cv: "/UsmanovAzim.pdf",
};

export const jobs = [
  {
    id: "bcgx",
    company: "BCG X",
    role: "Incoming Forward Deployed AI Engineer",
    period: "Starting Sep 2027",
    starts: "2027-09-13",
    location: "New York, NY",
    upcoming: true,
    tags: [],
    description: "Joining full-time after graduation.",
  },
  {
    id: "emc",
    company: "EMC National Life",
    role: "Software Engineer Intern",
    period: "Jul 2026 – Sep 2026",
    location: "Remote",
    logo: "/emclogo.png",
    logoAlt: "EMC logo",
    tags: ["C#", ".NET", "COBOL", "REST APIs"],
    description:
      "Rewrote a weekly scheduled COBOL program in C#, computing 25 financial fields for 92,000+ insurance policies, and cut its runtime by 84% by processing rows across 8 concurrent workers. Fixed a session state collision that blocked simultaneous agent and CRM website access in a 400+ page .NET app.",
  },
  {
    id: "briteco",
    company: "BriteCo",
    role: "Software Engineer Intern",
    period: "Jan 2026 – Mar 2026",
    location: "Evanston, IL · Hybrid",
    logo: "/briteco-icon.png",
    logoAlt: "BriteCo logo",
    tags: ["Python", "Docker", "GitHub Actions", "CI/CD"],
    description:
      "Migrated 10+ internal services from legacy APIs to a scalable backend architecture, analyzing dependencies across 100+ repositories to support migration planning. Modified repositories to enable GitHub Actions with runtime secret injection into Docker images for CI workflows.",
  },
  {
    id: "comed",
    company: "ComEd",
    role: "Software Engineer Intern",
    period: "Jun 2025 – Aug 2025",
    location: "Joliet, IL · Hybrid",
    logo: "/comedlogo.png",
    logoAlt: "ComEd logo",
    tags: ["VBA", "Microsoft Excel", "SCADA"],
    description:
      "Automated an Excel–Access data transfer pipeline via VBA, cutting processing time by 45%, and migrated 500+ pages of switch number records into a standardized sheet, reducing lookup time by 53%. Updated customer counts in SCADA for 20+ substations using OMS data.",
  },
  {
    id: "sensify",
    company: "Sensify Recycling",
    role: "Software Engineer Intern",
    period: "Nov 2024 – Jun 2025",
    location: "Evanston, IL · On-site",
    logo: "/sensifylogo.png",
    logoAlt: "Sensify logo",
    tags: ["Python", "Raspberry Pi", "Amazon S3", "Computer Vision"],
    description:
      "Built a Raspberry Pi data capture pipeline in Python to capture images and upload them to Amazon S3, and engineered an object detection pipeline with bounding box visualization. Developed a benchmarking script to compare classification accuracy and response time across LLMs via API calls.",
  },
  {
    id: "outlier",
    company: "Outlier AI",
    role: "LLM QA Analyst",
    period: "Jun 2024 – Sep 2024",
    location: "Remote",
    logo: "/outleirlogo.svg",
    logoAlt: "Outlier logo",
    tags: ["Python", "RLHF", "Prompt Engineering"],
    description:
      "Completed 70+ RLHF evaluations on AI-generated responses across single and multi-turn conversations, improving API tool choice accuracy. Wrote and refined prompts to train LLMs across code, math, and conversational tasks.",
  },
];

export const otherWork = [
  {
    id: "ta",
    company: "Northwestern University",
    short: "NU",
    role: "Undergraduate Teaching Assistant",
    period: "Sep 2026 – Dec 2026",
    location: "Evanston, IL · On-site",
    tags: ["Teaching", "Programming"],
    classes: ["GEN_ENG 151", "COMP_SCI 310"],
    description:
      "TA for GEN_ENG 151: Honors Programming for Engineers. Supported first-year students through office hours, debugging, and grading.",
  },
  {
    id: "shattemuc",
    company: "Shattemuc Yacht Club",
    role: "Summer Sailing Instructor",
    period: "Summers, 2021 – 2024",
    location: "Ossining, NY · On-site",
    logo: "/shattemuclogo.png",
    logoAlt: "Shattemuc Yacht Club logo",
    tags: ["Teaching", "Sailing"],
    description: "Taught students the fundamentals of Club 420 competitive racing.",
  },
  {
    id: "kumon",
    company: "Kumon",
    role: "Teaching Assistant",
    period: "Sep 2022 – May 2023",
    location: "Ossining, NY",
    logo: "/kumonlogo.png",
    logoAlt: "Kumon logo",
    tags: ["Teaching", "Mathematics"],
    description:
      "Assisted students with math and reading worksheets, grading work and tracking individual progress. Provided one-on-one guidance to reinforce foundational skills and independent problem-solving habits.",
  },
];

export const projects = [
  {
    id: "three-lives",
    title: "Three Lives",
    subtitle: "2D Platform Fighter · DSGN 300",
    description:
      "3 lives, 1 fight. A pixel platform fighter where three possible versions of my life fight it out, with online play over WebSockets and phones as controllers.",
    tags: ["TypeScript", "Phaser 3", "WebSockets"],
    link: "https://game.azimusmanov.com",
  },
  {
    id: "nidion",
    title: "Nidion",
    subtitle: "Krillion-Style Trivia Game",
    description:
      "A pixel-art trivia game with seven timed questions, where rarer correct answers take you deeper. Includes typo-tolerant answer matching and a live leaderboard.",
    tags: ["Next.js", "TypeScript", "Redis"],
    link: "https://nidion.azimusmanov.com",
  },
  {
    id: "imn",
    title: "IMN Law Firm Website",
    subtitle: "Professional Marketing Site for IMN Law",
    description:
      "Designed and developed a professional marketing website for a law firm, focusing on clean presentation and user experience. Built with Next.js and deployed on Vercel.",
    tags: ["Next.js", "React", "Vercel"],
    link: "http://imnlawfirm.com",
  },
  {
    id: "steadystep",
    title: "SteadyStep",
    subtitle: "Gait Analysis Healthtech Wearable · IEEE Best Impact Award",
    description:
      "Built with a team of 5 for IEEE, SteadyStep is a wearable device that analyzes how you walk and detects irregularities in real time, winning the Best Impact Award. It streams motion data from a custom-designed lightweight shoe attachment to a web dashboard that gives instant feedback and disease risks on your gait.",
    tags: ["C", "ESP32", "Python", "FastAPI", "WebSockets", "React"],
    link: "https://steadystep.azimusmanov.com",
  },
  {
    id: "wildcatch",
    title: "WildCatch",
    subtitle: "Pokémon GO-Inspired Study Game",
    description:
      "Inspired by the 'childhood games' theme of WildHacks 2026, a team of four worked to develop a Pokémon GO-inspired study web app, utilizing the user's GPS location to spawn and capture quiz characters across Northwestern's campus, reinforcing learning via the method of loci. Built and deployed a Node.js/Express REST API on Railway, integrating Supabase across 4 relational tables.",
    tags: ["JavaScript", "Supabase", "Railway", "Node.js"],
    link: "https://github.com/rohvvn/wildhacks2026",
  },
  {
    id: "robotic-arm",
    title: "Gesture-Controlled Robotic Arm",
    subtitle: "Computer Engineering Capstone Project",
    description:
      "Designed firmware for the HiWonder LeArm (6-DOF robotic arm) controlled via hand gestures using an MPU-6050 IMU accelerometer and flex sensor for real-time finger and wrist tracking.",
    tags: ["ESP32", "C++", "Arduino", "Robotics"],
    link: "https://www.youtube.com/watch?v=E3Fcq4fxuDs",
  },
  {
    id: "yogapal",
    title: "YogaPal",
    subtitle: "Real-Time Yoga Pose Classification System",
    description:
      "Real-time yoga pose classification and correction system using MediaPipe Pose and a Random Forest model. Designed a Flask UI backed by FastAPI to track reps, stream JSON feedback, and generate session summaries. Reduced jitter and misclassifications via EMA + debounce filtering, along with visibility gating for ground poses.",
    tags: ["Python", "MediaPipe", "OpenCV", "Flask"],
    link: "https://github.com/azimusmanov/yoga_pal",
  },
  {
    id: "gauntlet",
    title: "Iron Man Gauntlet",
    subtitle: "Comp E. 346 Final Project",
    description:
      "Wearable Iron Man-inspired gauntlet designed to bring fictional tech to life. Uses sensors to detect arm and finger movements — raising the hand lights up a repulsor LED and plays a sound, raising the middle finger triggers Back in Black by AC/DC, and snapping causes six infinity stone LEDs to light up with a matching sound effect.",
    tags: ["Microbit V2", "C", "Circuit Design"],
    link: "https://youtube.com/shorts/XP0y9XYDE2Q",
  },
  {
    id: "miza",
    title: "MizaAI",
    subtitle: "Wildhacks 2025",
    description:
      "Inspired by Wildhacks 2025's theme \"Choose Your Own Adventure,\" Miza was built to help students take control of their time and break free from distractions. Users describe study goals via voice input; Miza uses Google Gemini to generate a personalized dashboard with a timer and checklist. Tracks browser activity via a Chrome extension and uses eye tracking to assess attention levels, labeling visited sites as productive or unproductive.",
    tags: ["Python", "Gemini API", "OpenCV"],
    link: "https://devpost.com/software/lockedin-with-gemini",
  },
];
