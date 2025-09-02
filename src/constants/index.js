const navLinks = [
  {
    name: "Work",
    link: "#work",
  },
  {
    name: "Experience",
    link: "#experience",
  },
  {
    name: "Skills",
    link: "#skills",
  },
  {
    name: "Testimonials",
    link: "#testimonials",
  },
];

const words = [
  { text: "Ideas", imgPath: "/images/ideas.svg" },
  { text: "Concepts", imgPath: "/images/concepts.svg" },
  { text: "Designs", imgPath: "/images/designs.svg" },
  { text: "Code", imgPath: "/images/code.svg" },
  { text: "Ideas", imgPath: "/images/ideas.svg" },
  { text: "Concepts", imgPath: "/images/concepts.svg" },
  { text: "Designs", imgPath: "/images/designs.svg" },
  { text: "Code", imgPath: "/images/code.svg" },
];

const counterItems = [
  { value: 15, suffix: "+", label: "Years of Experience" },
  { value: 200, suffix: "+", label: "Satisfied Clients" },
  { value: 108, suffix: "+", label: "Completed Projects" },
  { value: 90, suffix: "%", label: "Client Retention Rate" },
];

const logoIconsList = [
  {
    imgPath: "/images/logos/company-logo-1.png",
  },
  {
    imgPath: "/images/logos/company-logo-2.png",
  },
  {
    imgPath: "/images/logos/company-logo-3.png",
  },
  {
    imgPath: "/images/logos/company-logo-4.png",
  },
  {
    imgPath: "/images/logos/company-logo-5.png",
  },
  {
    imgPath: "/images/logos/company-logo-6.png",
  },
  {
    imgPath: "/images/logos/company-logo-7.png",
  },
  {
    imgPath: "/images/logos/company-logo-8.png",
  },
  {
    imgPath: "/images/logos/company-logo-9.png",
  },
  {
    imgPath: "/images/logos/company-logo-10.png",
  },
  {
    imgPath: "/images/logos/company-logo-11.png",
  },
];

const abilities = [
  {
    imgPath: "/images/seo.png",
    title: "Quality Focus",
    desc: "Delivering high-quality results while maintaining attention to every detail.",
  },
  {
    imgPath: "/images/chat.png",
    title: "Reliable Communication",
    desc: "Keeping you updated at every step to ensure transparency and clarity.",
  },
  {
    imgPath: "/images/time.png",
    title: "On-Time Delivery",
    desc: "Making sure projects are completed on schedule, with quality & attention to detail.",
  },
];

const techStackImgs = [
  {
    name: "React Developer",
    imgPath: "/images/logos/react.png",
  },
  {
    name: "Python Developer",
    imgPath: "/images/logos/python.svg",
  },
  {
    name: "Backend Developer",
    imgPath: "/images/logos/node.png",
  },
  {
    name: "Interactive Developer",
    imgPath: "/images/logos/three.png",
  },
  {
    name: "Project Manager",
    imgPath: "/images/logos/git.svg",
  },
];

const techStackIcons = [
  {
    name: "React Developer",
    modelPath: "/models/react_logo-transformed.glb",
    scale: 1,
    rotation: [0, 0, 0],
  },
  {
    name: "Python Developer",
    modelPath: "/models/python-transformed.glb",
    scale: 0.8,
    rotation: [0, 0, 0],
  },
  {
    name: "Backend Developer",
    modelPath: "/models/node-transformed.glb",
    scale: 5,
    rotation: [0, -Math.PI / 2, 0],
  },
  {
    name: "Interactive Developer",
    modelPath: "/models/three.js-transformed.glb",
    scale: 0.05,
    rotation: [0, 0, 0],
  },
  {
    name: "Project Manager",
    modelPath: "/models/git-svg-transformed.glb",
    scale: 0.05,
    rotation: [0, -Math.PI / 4, 0],
  },
];

const expCards = [
  {
    review:
      "Brought creativity and technical expertise to the team, significantly improving frontend performance. Work has been invaluable in delivering faster experiences.",
    imgPath: "/images/exp1.png",
    logoPath: "/images/logo1.png",
    title: "Research Assistant",
    date: "September 2023 - July 2024",
    responsibilities: [
      "Conducted research in Deep Learning, focusing on EEG signal analysis.",
      "Designed and optimized models for mental state classification and seizure detection.",
      "Collaborated with a team to publish findings in academic journals.",
    ],
  },
  {
    review:
      "Developed a cutting-edge application to convert thoughts into words using EEG signals, creating a natural communication environment for differently-abled people.",
    imgPath: "/images/exp2.png",
    logoPath: "/images/logo2.png",
    title: "BrainTalk Developer",
    date: "September 2023 - March 2024",
    responsibilities: [
      "Developed an innovative application for thought-to-word conversion using EEG signals.",
      "Integrated advanced machine learning models to enhance accuracy.",
      "Collaborated with researchers to refine algorithms and improve user experience.",
    ],
  },
  {
    review:
      "Delivered exceptional work on full-stack projects, showcasing expertise in React, Node.js, and Firebase.",
    imgPath: "/images/exp3.png",
    logoPath: "/images/logo3.png",
    title: "Full-Stack Developer",
    date: "December 2022 - Present",
    responsibilities: [
      "Developed web and mobile applications for various clients on Upwork.",
      "Integrated AI models and Firebase for seamless backend operations.",
      "Ensured timely delivery of projects while maintaining high-quality standards.",
    ],
  },
];

const expLogos = [
  {
    name: "logo1",
    imgPath: "/images/logo1.png",
  },
  {
    name: "logo2",
    imgPath: "/images/logo2.png",
  },
  {
    name: "logo3",
    imgPath: "/images/logo3.png",
  },
];

const testimonials = [
  {
    name: "Client from Upwork",
    mentions: "@upworkclient",
    review:
      "Delivered exceptional work on our full-stack project. The attention to detail and ability to meet deadlines were impressive.",
    imgPath: "/images/client3.png",
  },
  {
    name: "Research Collaborator",
    mentions: "@researchpartner",
    review:
      "Working on EEG signal analysis was a great experience. The deep learning expertise brought to the table was top-notch.",
    imgPath: "/images/client5.png",
  },
  {
    name: "Tech Enthusiast",
    mentions: "@techenthusiast",
    review:
      "The 3D portfolio website is visually stunning and showcases advanced skills in React and Three.js. Truly impressive!",
    imgPath: "/images/client6.png",
  },
  {
    name: "Startup Founder",
    mentions: "@startupfounder",
    review:
      "The mobile app development exceeded expectations. The integration with AI models and Firebase was seamless and efficient.",
    imgPath: "/images/client2.png",
  },
  {
    name: "Project Manager",
    mentions: "@projectmanager",
    review:
      "The ability to transform complex requirements into functional and user-friendly applications is remarkable. Highly recommended!",
    imgPath: "/images/client4.png",
  },
];

const socialImgs = [
  {
    name: "insta",
    url: "https://www.instagram.com/",
    imgPath: "/images/insta.png",
  },
  {
    name: "fb",
    url: "https://www.facebook.com/",
    imgPath: "/images/fb.png",
  },
  {
    name: "x",
    url: "https://www.x.com/",
    imgPath: "/images/x.png",
  },
  {
    name: "linkedin",
    url: "https://www.linkedin.com/",
    imgPath: "/images/linkedin.png",
  },
];

export {
  words,
  abilities,
  logoIconsList,
  counterItems,
  expCards,
  expLogos,
  testimonials,
  socialImgs,
  techStackIcons,
  techStackImgs,
  navLinks,
};
