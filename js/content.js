/* Ahmed's portfolio content. The original main.js reads this object. */
window.PORTFOLIO = {
  name: "Ahmed",
  fullName: "Ahmed Naushad Sheikh",
  role: "AIML Student, Developer & Tech Enthusiast",
  startAltitude: 3800,
  about: {
    label: "About me",
    headline: ["Learning today,", "building tomorrow."],
    body: "I'm Ahmed Naushad Sheikh, a First Year (FY) student at Zeal College exploring Artificial Intelligence and Machine Learning. I enjoy programming, building web experiences and learning how technology works. I'm currently developing my skills in HTML, CSS, JavaScript, Python and C++.",
    cta: "Explore my learning"
  },
  work: {
    title: "Projects & learning.",
    blurb: "A few areas I'm exploring as I build my skills. I'll add project links as I publish my work.",
    projects: [
      { title: "Personal Portfolio", kind: "Web development", note: "In progress", href: "#about", text: "A personal website to introduce myself and showcase my learning journey.", cover: "dashboard", accent: "#ff343f" },
      { title: "Python Practice", kind: "Programming", note: "Learning", href: "#experience", text: "Beginner exercises to strengthen programming fundamentals and problem-solving.", cover: "terminal", accent: "#a9c1ff" },
      { title: "C++ Fundamentals", kind: "Programming", note: "Learning", href: "#experience", text: "Practice with core concepts, logic and structured programming.", cover: "terminal", accent: "#ffc2d4" },
      { title: "AIML Exploration", kind: "Artificial intelligence", note: "Learning", href: "#experience", text: "Exploring the foundations of artificial intelligence and machine learning.", cover: "notes", accent: "#9be7c4" }
    ]
  },
  experience: {
    label: "My journey",
    title: "Learning journey.",
    items: [
      { when: "2026 – Present", title: "First Year (FY) Student", org: "Zeal College", summary: "Building a foundation in engineering, technology and Artificial Intelligence & Machine Learning.", stack: ["AIML", "Engineering", "Learning"] },
      { when: "Present", title: "Web Development", org: "Self-learning", summary: "Practising how to create clean, responsive websites and interactive interfaces.", stack: ["HTML5", "CSS3", "JavaScript"] },
      { when: "Present", title: "Programming Foundations", org: "Continuous learning", summary: "Strengthening coding fundamentals through regular practice.", stack: ["Python", "C++"] }
    ]
  },
  contact: {
    label: "Let's connect",
    headline: ["Have an idea?", "Let's talk."],
    email: "",
    primary: { label: "Message me on Instagram", href: "https://www.instagram.com/its.__ahm3d/" },
    links: [
      { label: "Instagram", href: "https://www.instagram.com/its.__ahm3d/" },
      { label: "Discord", href: "https://discord.gg/vvWYRxR2" },
      { label: "Facebook", href: "https://www.facebook.com/" }
    ]
  },
  /* The original SVG actor remains available to the animation engine. */
  character: {
    skin: "#c98f68", eyes: "#252525", hair: "#171717",
    hoodie: "#15151b", hoodieShade: "#e32636", pants: "#17191f",
    shoes: "#f4f4f4", cream: "#fff3df"
  }
};
