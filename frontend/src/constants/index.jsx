import React from "react";

import {
  web,
  javascript,
  html,
  reactjs,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
} from "../assets";

// Custom imports
import djangoImg from "../assets/django.png";
import pythonImg from "../assets/Python.png";
import networkSecurityImg from "../assets/Network-Security.png";
import cyberSecurityImg from "../assets/Cyber-Security-Specialist.png";
import blenderImg from "../assets/Blender.png";
import bisagnImg from "../assets/bisagn.png";
import bytexlImg from "../assets/bytexl.png";

import subdImg from "../assets/SubD.png";
import websiteVisuallyImpairedImg from "../assets/Website-for-Visually-Impaired.png";
import noteAppImg from "../assets/Note-app.png";
import toursTravelImg from "../assets/Tours-and-Travel.png";

/* ----------------------------------------------
   NAVIGATION
----------------------------------------------- */

export const navLinks = [
  { id: "about", title: "About" },
  { id: "work", title: "Work" },
  { id: "contact", title: "Contact" },
];

/* ----------------------------------------------
   SERVICES
----------------------------------------------- */

const services = [
  { title: "Backend Developer (Python / Django / REST)", icon: djangoImg },
  { title: "Full-Stack Developer (Django + React.js)", icon: reactjs },
  { title: "Security-Focused Developer (Secure Coding & Automation)", icon: networkSecurityImg },
  { title: "Python Developer", icon: pythonImg },
  { title: "AI & Automation Integrator", icon: cyberSecurityImg },
  { title: "3D UI & Interface Designer (Blender / Figma)", icon: blenderImg },
];

/* ----------------------------------------------
   TECHNOLOGIES
----------------------------------------------- */

const technologies = [
  { name: "Python", icon: pythonImg },
  { name: "Django", icon: djangoImg },
  { name: "React JS", icon: reactjs },
  { name: "JavaScript", icon: javascript },
  { name: "Node JS", icon: nodejs },
  { name: "MongoDB", icon: mongodb },
  { name: "git", icon: git },
  { name: "Network Security", icon: networkSecurityImg },
  { name: "Figma", icon: figma },
  { name: "Blender", icon: blenderImg },
  { name: "Docker", icon: docker },
  { name: "Web", icon: web },
  { name: "HTML", icon: html },
];

/* ----------------------------------------------
   EXPERIENCE
----------------------------------------------- */

const experiences = [
  {
    title: "Cyber Security & Automation Intern",
    company_name: "BISAG-N (MeitY, Government of India)",
    icon: bisagnImg,
    iconBg: "#383E56",
    date: "December 2024 – April 2025",
    points: [
      "Built a full security automation system using Django & REST APIs — covering subdomain enumeration, malware scanning, threat intelligence, and PDF reporting.",
      "Reduced manual security audit time by over 60% through full workflow automation.",
      "Developed structured dashboards and actionable vulnerability insights.",
      "Project earned recognition at the Dewang Mehta IT Awards 2025.",
    ],
  },
  {
    title: "Software Developer Intern",
    company_name: "ByteXL",
    icon: bytexlImg,
    iconBg: "#E6DEDD",
    date: "May 2024 – June 2024",
    points: [
      "Built responsive UI components using React.js.",
      "Improved performance and optimized layout rendering.",
      "Collaborated across teams to refine user experience.",
      "Ensured cross-browser compatibility and clean code structure.",
    ],
  },
];

/* ----------------------------------------------
   TESTIMONIALS
----------------------------------------------- */

const testimonials = [
  {
    testimonial:
      "Dev combines backend engineering with a strong security mindset — a rare and valuable combination.",
    name: "Jatin Sharma",
    designation: "Security Analyst",
    image: "https://randomuser.me/api/portraits/men/76.jpg",
  },
  {
    testimonial:
      "He delivers scalable, well-structured solutions. His Django + React skills are impressive.",
    name: "Devashish Laxkar",
    designation: "Software Engineer",
    image: "https://randomuser.me/api/portraits/men/51.jpg",
  },
  {
    testimonial:
      "His accessibility-first e-commerce work was thoughtful, inclusive, and technically solid.",
    name: "Vishal Talaicha",
    designation: "Product Manager",
    image: "https://randomuser.me/api/portraits/men/65.jpg",
  },
];

/* ----------------------------------------------
   PROJECTS — Converted to safe STRING descriptions
----------------------------------------------- */

const projects = [
  {
    name: "Cybersecurity Automation Platform (Award Winning)",
    description:
      "A complete security automation system built with Django and REST APIs, integrating subdomain enumeration, malware analysis, threat intelligence, and automated PDF-based reporting. Designed to replace manual security workflows with a unified automated engine. Recognized at the Dewang Mehta IT Awards 2025.",
    tags: [
      { name: "Django", color: "green-text-gradient" },
      { name: "Automation", color: "pink-text-gradient" },
      { name: "Security", color: "blue-text-gradient" },
    ],
    image: subdImg,
    source_code_link: "https://github.com/DevSharma2458/Subdomain-Enumeration",
  },

  {
    name: "Accessible E-Commerce Platform",
    description:
      "A full-stack e-commerce platform built for visually impaired users with features such as voice search, speech-to-text, text-to-speech, keyboard-only navigation, and high-contrast UI. Developed using React and Django with a strong focus on accessibility and inclusivity.",
    tags: [
      { name: "React", color: "blue-text-gradient" },
      { name: "Django", color: "green-text-gradient" },
      { name: "Accessibility", color: "pink-text-gradient" },
    ],
    image: websiteVisuallyImpairedImg,
    source_code_link:
      "https://github.com/DevSharma2458/REACT-E-Commerce-Website-for-Visually-Impaired-",
  },

  {
    name: "Secure Note App (JWT Authentication)",
    description:
      "A secure note-taking application using Django REST Framework and React.js. Implements JWT authentication, protected routes, and secure user data handling. Built to demonstrate strong backend security practices.",
    tags: [
      { name: "Django", color: "pink-text-gradient" },
      { name: "JWT", color: "blue-text-gradient" },
      { name: "React", color: "green-text-gradient" },
    ],
    image: noteAppImg,
    source_code_link:
      "https://github.com/DevSharma2458/Django-React-Project-NOTE-APP-with-Authentication-and-high-security",
  },

  {
    name: "Tours & Travel Website",
    description:
      "A responsive travel platform built in React.js featuring destination listings, blogs, testimonials, hotel booking UI, and flight search flows. Backend development in Django is ongoing.",
    tags: [
      { name: "React", color: "blue-text-gradient" },
      { name: "UI/UX", color: "green-text-gradient" },
      { name: "Django", color: "pink-text-gradient" },
    ],
    image: toursTravelImg,
    source_code_link:
      "https://github.com/DevSharma2458/Tours-and-Travel-Website",
     live_demo_link: "https://tours-travels-dev.netlify.app/",  
  },
];

export { services, technologies, experiences, testimonials, projects };