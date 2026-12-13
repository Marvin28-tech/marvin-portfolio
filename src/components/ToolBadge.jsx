import React from "react";
import {
  Code2, Server, Globe, Database, Layers3, Cpu, Sparkles,
  Terminal, ShieldCheck, Box, Workflow, Cloud, CheckCircle
} from "lucide-react";

// Official brand SVG paths and configurations
export const TOOL_DATA = {
  // Frontend tools
  react: {
    name: "React.js",
    category: "Frontend",
    color: "#61DAFB",
    bg: "rgba(97, 218, 251, 0.12)",
    border: "rgba(97, 218, 251, 0.3)",
    svg: (
      <svg viewBox="-11.5 -10.23174 23 20.46348" width="100%" height="100%">
        <circle cx="0" cy="0" r="2.05" fill="#61DAFB" />
        <g stroke="#61DAFB" strokeWidth="1" fill="none">
          <ellipse rx="11" ry="4.2" />
          <ellipse rx="11" ry="4.2" transform="rotate(60)" />
          <ellipse rx="11" ry="4.2" transform="rotate(120)" />
        </g>
      </svg>
    )
  },
  javascript: {
    name: "JavaScript (ES6+)",
    category: "Frontend / Lang",
    color: "#F7DF1E",
    bg: "rgba(247, 223, 30, 0.12)",
    border: "rgba(247, 223, 30, 0.3)",
    svg: (
      <svg viewBox="0 0 24 24" width="100%" height="100%">
        <rect width="24" height="24" rx="4" fill="#F7DF1E" />
        <path fill="#000000" d="M19.885 16.58c-.1-.7-.6-1.2-1.7-1.2-.9 0-1.4.4-1.4 1.5v6.3h-1.6v-6.3c0-2 1.2-2.9 2.9-2.9 1.3 0 2.3.7 2.9 2.1l-1.1.5zm-6.4 1.1c-.7-.4-1.1-1-1.5-1.7l-.9.6c.5 1 1.2 1.8 2.4 2.2 1.2.4 2.6.3 3.4-.4 1-.9 1-2.1.4-3.1-.6-.9-2.1-1.3-3.1-1.8-.8-.3-1.1-.7-1.1-1.2 0-.6.5-1.1 1.3-1.1.7 0 1.2.3 1.6.9l.9-.6c-.5-.9-1.2-1.3-2.4-1.3-1.6 0-2.6 1-2.6 2.4 0 1.3.8 2 2.2 2.5 1 .4 1.9.7 2.1 1.3.3.8-.3 1.6-1.6 1.6-.7 0-1.4-.3-1.9-.9z" />
      </svg>
    )
  },
  tailwind: {
    name: "Tailwind CSS",
    category: "Frontend",
    color: "#06B6D4",
    bg: "rgba(6, 182, 212, 0.12)",
    border: "rgba(6, 182, 212, 0.3)",
    svg: (
      <svg viewBox="0 0 24 24" width="100%" height="100%" fill="#06B6D4">
        <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.336 6.182 14.975 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.336 13.382 8.975 12 6.001 12z" />
      </svg>
    )
  },
  html5: {
    name: "HTML5",
    category: "Frontend",
    color: "#E34F26",
    bg: "rgba(227, 79, 38, 0.12)",
    border: "rgba(227, 79, 38, 0.3)",
    svg: (
      <svg viewBox="0 0 24 24" width="100%" height="100%" fill="#E34F26">
        <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438zm16.536 6.363H5.964l.24 2.7h11.603zm-.48 5.39H8.76l.24 2.7h7.27l-.36 4.02-3.91 1.08-3.91-1.08-.24-2.7h-2.7l.42 4.73 6.43 1.78 6.43-1.78z" />
      </svg>
    )
  },
  css3: {
    name: "CSS3",
    category: "Frontend",
    color: "#1572B6",
    bg: "rgba(21, 114, 182, 0.12)",
    border: "rgba(21, 114, 182, 0.3)",
    svg: (
      <svg viewBox="0 0 24 24" width="100%" height="100%" fill="#1572B6">
        <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438zm16.536 6.363H5.964l.24 2.7h11.603zm-.48 5.39H8.76l.24 2.7h7.27l-.36 4.02-3.91 1.08-3.91-1.08-.24-2.7h-2.7l.42 4.73 6.43 1.78 6.43-1.78z" />
      </svg>
    )
  },
  vite: {
    name: "Vite",
    category: "Frontend Tool",
    color: "#646CFF",
    bg: "rgba(100, 108, 255, 0.12)",
    border: "rgba(100, 108, 255, 0.3)",
    svg: (
      <svg viewBox="0 0 24 24" width="100%" height="100%">
        <path d="m23.6 3.4-11.4 20.2c-.3.5-1 .5-1.3 0L.4 3.4c-.4-.7.1-1.5.9-1.5h21.4c.8 0 1.3.8.9 1.5z" fill="#BD34FE" />
        <path d="m17.5 1.5-6.8 12.3-2.6-5.1c-.2-.4-.8-.4-.9 0L5.3 12.4.9 3.5c-.3-.5.1-1.1.7-1.1h15.2c.4 0 .8-.6.7-.9z" fill="#FFEA83" />
        <path d="m13.2 5.5-2.2 4.4h3.1l-4.7 8.3 1.4-5.3H8.3l4.9-7.4z" fill="#FFFFFF" />
      </svg>
    )
  },
  axios: {
    name: "Axios",
    category: "Frontend / Networking",
    color: "#5A29E4",
    bg: "rgba(90, 41, 228, 0.12)",
    border: "rgba(90, 41, 228, 0.3)",
    svg: (
      <svg viewBox="0 0 24 24" width="100%" height="100%" fill="#5A29E4">
        <path d="M11 2.05v3.03A7 7 0 0 0 5.08 11H2.05A10 10 0 0 1 11 2.05zm2 0A10 10 0 0 1 21.95 11h-3.03A7 7 0 0 0 13 5.08V2.05zm5.92 10.95h3.03A10 10 0 0 1 13 21.95v-3.03a7 7 0 0 0 5.92-5.92zM11 18.92v3.03A10 10 0 0 1 2.05 13h3.03A7 7 0 0 0 11 18.92zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" />
      </svg>
    )
  },
  vscode: {
    name: "VS Code",
    category: "Frontend / IDE",
    color: "#007ACC",
    bg: "rgba(0, 122, 204, 0.12)",
    border: "rgba(0, 122, 204, 0.3)",
    svg: (
      <svg viewBox="0 0 24 24" width="100%" height="100%" fill="#007ACC">
        <path d="M23.15 2.587 18.21.21a1.494 1.494 0 0 0-1.705.29l-9.46 8.63-4.12-3.128a.999.999 0 0 0-1.276.057L.327 7.276A1 1 0 0 0 .32 8.7l3.63 3.3-3.63 3.3a1 1 0 0 0 .006 1.424l1.322 1.217a.998.998 0 0 0 1.276.057l4.12-3.128 9.46 8.63a1.492 1.492 0 0 0 1.704.29l4.94-2.377A1.5 1.5 0 0 0 24 20.06V3.939a1.5 1.5 0 0 0-.85-1.352zM18 17.5 10.25 12 18 6.5z" />
      </svg>
    )
  },

  // Backend tools
  java: {
    name: "Java",
    category: "Backend / Language",
    color: "#F89820",
    bg: "rgba(248, 152, 32, 0.12)",
    border: "rgba(248, 152, 32, 0.3)",
    svg: (
      <svg viewBox="0 0 24 24" width="100%" height="100%" fill="#F89820">
        <path d="M8.851 18.56s-.917.534.667.7c2.277.24 3.737.218 6.444-.24 0 0 .587.385 1.533.727-4.887 1.907-11.667-.14-8.644-1.187m-.573-2.925s-1.173.743.513.978c2.44.341 4.96.34 7.915-.177 0 0 .393.364 1.157.653-5.748 1.637-12.723.238-9.585-1.454m9.37-4.321c1.282.887.498 1.954-.746 2.684-2.316 1.36-4.577 1.48-6.903.714-.73-.241-1.392-.476-1.392-.476s.447-.28 1.37-.215c2.314.164 4.342-.047 6.13-.807 1.16-.492 1.541-1.899 1.541-1.899M10.16 4.79c.677 1.258-.564 2.802-.564 2.802s1.429-1.282 2.766-.543c1.693.937 1.127 2.502.506 3.824 1.28-1.579 1.696-3.239.52-4.223-.974-.816-1.921-.77-3.228-1.86m5.207 7.15c.571 2.052-1.947 3.516-4.637 3.905-2.285.33-4.99-.074-6.302-.977-.428-.295-.198-.598.24-.717 2.14-.582 3.844-.287 6.945-.63 1.884-.209 3.23-.945 3.754-1.581M14.618 0c1.077 1.41-.05 2.804-.05 2.804s1.63-1.076 2.793-.195c1.472 1.115.65 2.871.05 4.364 1.58-1.745 2.05-3.666.52-4.832-1.265-.964-2.193-.902-3.313-2.141" />
      </svg>
    )
  },
  springboot: {
    name: "Spring Boot",
    category: "Backend / Framework",
    color: "#6DB33F",
    bg: "rgba(109, 179, 63, 0.12)",
    border: "rgba(109, 179, 63, 0.3)",
    svg: (
      <svg viewBox="0 0 24 24" width="100%" height="100%" fill="#6DB33F">
        <path d="m23.693 10.706-4.73-8.185c-.41-.71-1.417-1.294-2.24-1.294h-9.45c-.82 0-1.831.584-2.24 1.294L.306 10.706c-.41.71-.41 1.873 0 2.584l4.725 8.189c.41.71 1.417 1.294 2.24 1.294h9.455c.82 0 1.826-.584 2.24-1.294l4.726-8.19c.41-.71.41-1.873 0-2.583zM10.976 5.755c0-.537.438-.975.974-.975s.975.438.975.975v5.821a.976.976 0 0 1-1.948 0zm.974 12.43a6.616 6.616 0 0 1-6.607-6.609A6.64 6.64 0 0 1 8.01 6.272a.866.866 0 0 1 1.214.18.866.866 0 0 1-.178 1.213 4.876 4.876 0 0 0 5.812 7.827 4.88 4.88 0 0 0 1.967-3.916 4.9 4.9 0 0 0-1.986-3.925.87.87 0 0 1-.183-1.214.87.87 0 0 1 1.214-.183 6.63 6.63 0 0 1 2.687 5.322 6.613 6.613 0 0 1-6.608 6.608" />
      </svg>
    )
  },
  mysql: {
    name: "MySQL",
    category: "Backend / Database",
    color: "#00758F",
    bg: "rgba(0, 117, 143, 0.12)",
    border: "rgba(0, 117, 143, 0.3)",
    svg: (
      <svg viewBox="0 0 24 24" width="100%" height="100%" fill="#00758F">
        <path d="M12.03 2.18c-5.22 0-9.45 2.14-9.45 4.77v10.1c0 2.63 4.23 4.77 9.45 4.77s9.45-2.14 9.45-4.77V6.95c0-2.63-4.23-4.77-9.45-4.77zm0 2.22c4.32 0 7.35 1.64 7.35 2.55s-3.03 2.55-7.35 2.55-7.35-1.64-7.35-2.55 3.03-2.55 7.35-2.55zm0 15.2c-4.32 0-7.35-1.64-7.35-2.55V14.5c1.8 1.2 4.5 1.7 7.35 1.7s5.55-.5 7.35-1.7v2.6c0 .91-3.03 2.55-7.35 2.55zm0-4.5c-4.32 0-7.35-1.64-7.35-2.55v-2.6c1.8 1.2 4.5 1.7 7.35 1.7s5.55-.5 7.35-1.7v2.6c0 .91-3.03 2.55-7.35 2.55z" />
      </svg>
    )
  },
  hibernate: {
    name: "Hibernate JPA",
    category: "Backend / ORM",
    color: "#59666C",
    bg: "rgba(89, 102, 108, 0.14)",
    border: "rgba(89, 102, 108, 0.3)",
    svg: (
      <svg viewBox="0 0 24 24" width="100%" height="100%" fill="#59666C">
        <path d="M12 2C6.48 2 2 4.02 2 6.5v11C2 19.98 6.48 22 12 22s10-2.02 10-4.5v-11C22 4.02 17.52 2 12 2zm0 2c4.42 0 8 1.57 8 2.5S16.42 9 12 9s-8-1.57-8-2.5S7.58 4 12 4zm8 13.5c0 .93-3.58 2.5-8 2.5s-8-1.57-8-2.5v-2.1c1.9 1.3 4.8 1.6 8 1.6s6.1-.3 8-1.6zm0-4.5c0 .93-3.58 2.5-8 2.5s-8-1.57-8-2.5v-2.1c1.9 1.3 4.8 1.6 8 1.6s6.1-.3 8-1.6z" />
      </svg>
    )
  },
  rest: {
    name: "RESTful APIs",
    category: "Backend / Architecture",
    color: "#8B5CF6",
    bg: "rgba(139, 92, 246, 0.12)",
    border: "rgba(139, 92, 246, 0.3)",
    svg: (
      <svg viewBox="0 0 24 24" width="100%" height="100%" fill="#8B5CF6">
        <path d="M18 4h-4a2 2 0 0 0-2 2v2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-2h4a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm-4 14H6v-8h6v2a2 2 0 0 0 2 2zm6-6h-4v-2a2 2 0 0 0-2-2h-2V6h8z" />
      </svg>
    )
  },
  jwt: {
    name: "JWT Authentication",
    category: "Backend / Security",
    color: "#D63AFF",
    bg: "rgba(214, 58, 255, 0.12)",
    border: "rgba(214, 58, 255, 0.3)",
    svg: (
      <svg viewBox="0 0 24 24" width="100%" height="100%" fill="#D63AFF">
        <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 3.6c4.632 0 8.4 3.768 8.4 8.4 0 4.632-3.768 8.4-8.4 8.4-4.632 0-8.4-3.768-8.4-8.4 0-4.632 3.768-8.4 8.4-8.4zm-1.8 3.6v7.2l5.4-3.6z" />
      </svg>
    )
  },
  postman: {
    name: "Postman",
    category: "Backend / Testing",
    color: "#FF6C37",
    bg: "rgba(255, 108, 55, 0.12)",
    border: "rgba(255, 108, 55, 0.3)",
    svg: (
      <svg viewBox="0 0 24 24" width="100%" height="100%" fill="#FF6C37">
        <path d="M13.626 9.873c-.563.39-1.22.62-1.93.62-1.92 0-3.48-1.56-3.48-3.48 0-1.92 1.56-3.48 3.48-3.48 1.92 0 3.48 1.56 3.48 3.48 0 .42-.08.82-.22 1.19l3.52 1.76c.4-.88.63-1.86.63-2.95C18.106 3.13 14.975 0 11.116 0 7.256 0 4.126 3.13 4.126 6.99c0 3.86 3.13 6.99 6.99 6.99 1.21 0 2.34-.31 3.33-.86l-2.02-3.25zM22.81 13.5l-3.32-1.66c-.46.8-1.12 1.47-1.91 1.93l1.66 3.32c1.47-.85 2.68-2.06 3.57-3.59zM1.19 13.5c.89 1.53 2.1 2.74 3.57 3.59l1.66-3.32c-.79-.46-1.45-1.13-1.91-1.93L1.19 13.5zm10.5 7.5c-3.86 0-6.99-3.13-6.99-6.99 0-.42.08-.82.22-1.19L1.4 11.06c-.4.88-.63 1.86-.63 2.95 0 5.42 4.39 9.81 9.81 9.81 1.92 0 3.71-.55 5.23-1.5l-2.02-3.25c-.8.54-1.77.85-2.82.85z" />
      </svg>
    )
  },
  maven: {
    name: "Maven",
    category: "Backend / Build",
    color: "#C71A36",
    bg: "rgba(199, 26, 54, 0.12)",
    border: "rgba(199, 26, 54, 0.3)",
    svg: (
      <svg viewBox="0 0 24 24" width="100%" height="100%" fill="#C71A36">
        <path d="M19.167 4.195C17.07 1.83 14.15.283 10.975.023c-.702-.057-1.36.31-1.65.922L4.01 12.18c-.37.777.01 1.702.82 2.003 2.12.79 4.46.72 6.54-.2 2.08-.92 3.73-2.58 4.63-4.66l3.167-7.248zM9.8 19.3c-2.3.8-4.8.7-7.1-.3-.6-.3-.9-1-.8-1.7l1.7-6.2c.2-.7.9-1.2 1.7-1.1 1.4.2 2.8.8 4 1.7.5.4.7 1 .5 1.6l-1.5 4.5c-.2.6.2 1.2.7 1.4.3.1.5.1.8.1z" />
      </svg>
    )
  },
  intellij: {
    name: "IntelliJ IDEA",
    category: "Backend / IDE",
    color: "#FE315D",
    bg: "rgba(254, 49, 93, 0.12)",
    border: "rgba(254, 49, 93, 0.3)",
    svg: (
      <svg viewBox="0 0 24 24" width="100%" height="100%">
        <rect width="24" height="24" rx="4" fill="#000000" />
        <path fill="#FE315D" d="M4 18h8v2H4z" />
        <path fill="#3B82F6" d="M4 4h3v10H4z" />
        <path fill="#FE315D" d="M10 4h3v6h-3z" />
        <path fill="#FFFFFF" d="M14 10h6v2h-6z" />
      </svg>
    )
  },

  // Full Stack & DevOps tools
  mongodb: {
    name: "MongoDB",
    category: "Full Stack / NoSQL",
    color: "#47A248",
    bg: "rgba(71, 162, 72, 0.12)",
    border: "rgba(71, 162, 72, 0.3)",
    svg: (
      <svg viewBox="0 0 24 24" width="100%" height="100%" fill="#47A248">
        <path d="M17.193 9.555c-1.264-5.58-4.252-7.414-4.573-8.115-.28-.394-.53-.954-.735-1.44-.036.495-.055.685-.523 1.184-.723.566-4.438 3.682-4.74 10.02-.282 5.912 4.27 9.435 4.888 9.884l.07.05A74 74 0 0 1 11.91 24h.481a29 29 0 0 1 .51-3.07c.417-.296.604-.463.85-.693a11.34 11.34 0 0 0 3.639-8.464c.01-.814-.103-1.662-.197-2.218m-5.336 8.195s0-8.291.275-8.29c.213 0 .49 10.695.49 10.695-.381-.045-.765-1.76-.765-2.405" />
      </svg>
    )
  },
  blockchain: {
    name: "Blockchain / Web3",
    category: "Full Stack / Ledger",
    color: "#10B981",
    bg: "rgba(16, 185, 129, 0.12)",
    border: "rgba(16, 185, 129, 0.3)",
    svg: (
      <svg viewBox="0 0 24 24" width="100%" height="100%" fill="#10B981">
        <path d="M12 1.5 3 6.7v10.6l9 5.2 9-5.2V6.7zm0 2.3 6.8 3.9L12 11.6 5.2 7.7zm-7.5 5.2 6.5 3.8v7.6l-6.5-3.8zm15 7.6-6.5 3.8v-7.6l6.5-3.8z" />
      </svg>
    )
  },
  docker: {
    name: "Docker",
    category: "Full Stack / DevOps",
    color: "#2496ED",
    bg: "rgba(36, 150, 237, 0.12)",
    border: "rgba(36, 150, 237, 0.3)",
    svg: (
      <svg viewBox="0 0 24 24" width="100%" height="100%" fill="#2496ED">
        <path d="M13.983 11.078h2.119a.186.186 0 0 0 .186-.185V9.006a.186.186 0 0 0-.186-.186h-2.119a.185.185 0 0 0-.185.185v1.888c0 .102.083.185.185.185m-2.954-5.43h2.118a.186.186 0 0 0 .186-.186V3.574a.186.186 0 0 0-.186-.185h-2.118a.185.185 0 0 0-.185.185v1.888c0 .102.082.185.185.185m0 2.716h2.118a.187.187 0 0 0 .186-.186V6.29a.186.186 0 0 0-.186-.185h-2.118a.185.185 0 0 0-.185.185v1.887c0 .102.082.186.185.186m-2.93 0h2.12a.186.186 0 0 0 .184-.186V6.29a.185.185 0 0 0-.185-.185H8.1a.185.185 0 0 0-.185.185v1.887c0 .102.083.186.185.186m-2.964 0h2.119a.186.186 0 0 0 .185-.186V6.29a.185.185 0 0 0-.185-.185H5.136a.186.186 0 0 0-.186.185v1.887c0 .102.084.186.186.186m5.893 2.715h2.118a.186.186 0 0 0 .186-.186V9.006a.186.186 0 0 0-.186-.186h-2.118a.185.185 0 0 0-.185.185v1.888c0 .102.082.185.185.185m-2.93 0h2.12a.185.185 0 0 0 .184-.186V9.006a.185.185 0 0 0-.184-.186h-2.12a.185.185 0 0 0-.185.185v1.888c0 .102.083.185.185.185m-2.964 0h2.119a.185.185 0 0 0 .185-.186V9.006a.185.185 0 0 0-.185-.186H5.136a.186.186 0 0 0-.186.185v1.888c0 .102.084.185.186.185m-2.928 0h2.119a.185.185 0 0 0 .185-.186V9.006a.185.185 0 0 0-.185-.186H2.208a.186.186 0 0 0-.186.185v1.888c0 .102.084.185.186.185m21.758.337c-.12-.132-.397-.24-.73-.24h-1.423a4.7 4.7 0 0 0-3.923-2.09c-.19 0-.374.015-.558.043v-.043H16.92v2.716h5.71a.88.88 0 0 1 .425.105c.08.05.15.114.18.196.08.204-.03.447-.21.65-1.04 1.18-2.67 1.84-4.7 1.84H1.38c-.37 0-.69.24-.8.59-.72 2.37.1 4.72 1.95 6.27 1.7 1.42 4.14 2.1 6.88 2.1 6.83 0 11.87-4.13 13.06-10.23.6-.14 1.1-.48 1.4-.95.3-.47.33-1.01.1-1.49" />
      </svg>
    )
  },
  git: {
    name: "Git & GitHub",
    category: "Full Stack / VCS",
    color: "#F05032",
    bg: "rgba(240, 80, 50, 0.12)",
    border: "rgba(240, 80, 50, 0.3)",
    svg: (
      <svg viewBox="0 0 24 24" width="100%" height="100%" fill="#F05032">
        <path d="M23.546 10.93 13.067.452a1.55 1.55 0 0 0-2.188 0L8.708 2.627l2.76 2.76a1.838 1.838 0 0 1 2.327 2.341l2.658 2.66a1.838 1.838 0 0 1 1.9 3.039 1.837 1.837 0 0 1-2.6 0 1.85 1.85 0 0 1-.404-1.996L12.86 8.955v6.525c.176.086.342.203.488.348a1.85 1.85 0 0 1 0 2.6 1.844 1.844 0 0 1-2.609 0 1.834 1.834 0 0 1 0-2.598c.182-.18.387-.316.605-.406V8.835a1.834 1.834 0 0 1-.996-2.41L7.636 3.7.45 10.881c-.6.605-.6 1.584 0 2.189l10.48 10.477a1.545 1.545 0 0 0 2.186 0l10.43-10.43a1.544 1.544 0 0 0 0-2.187" />
      </svg>
    )
  },
  github: {
    name: "GitHub",
    category: "Full Stack / Collab",
    color: "#E6EDF3",
    bg: "rgba(255, 255, 255, 0.1)",
    border: "rgba(255, 255, 255, 0.25)",
    svg: (
      <svg viewBox="0 0 24 24" width="100%" height="100%" fill="currentColor">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
      </svg>
    )
  }
};

// Aliases lookup table for fuzzy matching
const ALIAS_MAP = {
  // Frontend
  react: "react",
  "react.js": "react",
  reactjs: "react",
  javascript: "javascript",
  "javascript (es6+)": "javascript",
  js: "javascript",
  tailwind: "tailwind",
  "tailwind css": "tailwind",
  tailwindcss: "tailwind",
  html: "html5",
  html5: "html5",
  css: "css3",
  css3: "css3",
  vite: "vite",
  vitejs: "vite",
  axios: "axios",
  vscode: "vscode",
  "vs code": "vscode",
  "visual studio code": "vscode",

  // Backend
  java: "java",
  "java se": "java",
  "java ee": "java",
  springboot: "springboot",
  "spring boot": "springboot",
  "spring data jpa": "springboot",
  "spring security": "springboot",
  spring: "springboot",
  mysql: "mysql",
  sql: "mysql",
  "mysql / sql": "mysql",
  rdbms: "mysql",
  hibernate: "hibernate",
  "hibernate jpa": "hibernate",
  "hibernate / jpa": "hibernate",
  jpa: "hibernate",
  orm: "hibernate",
  rest: "rest",
  "rest api": "rest",
  "rest apis": "rest",
  "restful api": "rest",
  "restful apis": "rest",
  "rest api design": "rest",
  jwt: "jwt",
  "jwt authentication": "jwt",
  postman: "postman",
  "postman & apis": "postman",
  maven: "maven",
  intellij: "intellij",
  "intellij idea": "intellij",

  // Full Stack & DevOps
  mongodb: "mongodb",
  nosql: "mongodb",
  blockchain: "blockchain",
  "web3.js": "blockchain",
  web3: "blockchain",
  ethereum: "blockchain",
  "smart contracts": "blockchain",
  docker: "docker",
  git: "git",
  "git & github": "git",
  github: "github"
};

// Resolve any string to a full tool definition
export function getToolInfo(rawName) {
  if (!rawName) return null;
  const key = String(rawName).toLowerCase().trim();
  const matchedKey = ALIAS_MAP[key];
  if (matchedKey && TOOL_DATA[matchedKey]) {
    return {
      ...TOOL_DATA[matchedKey],
      displayName: rawName
    };
  }

  // Graceful fallback for custom or unmapped items
  return {
    name: rawName,
    displayName: rawName,
    category: "Technology",
    color: "#A78BFA",
    bg: "rgba(167, 139, 250, 0.12)",
    border: "rgba(167, 139, 250, 0.25)",
    svg: <Code2 size={15} className="text-violet-400" />
  };
}

// Visual tool icon alone
export function ToolIcon({ name, size = 15, className = "" }) {
  const info = getToolInfo(name);
  if (!info) return <Code2 size={size} className={className} />;

  return (
    <span
      className={`inline-flex items-center justify-center shrink-0 ${className}`}
      style={{ width: size, height: size, color: info.color }}
      title={info.name}
      aria-hidden="true"
    >
      {info.svg}
    </span>
  );
}

// Tool Badge with Icon + Name
export function ToolBadge({ name, size = "md", showCategory = false, className = "" }) {
  const info = getToolInfo(name);
  if (!info) return null;

  const isSmall = size === "sm";

  return (
    <span
      className={`tool-badge ${isSmall ? "!py-0.5 !px-2 !text-[11px]" : ""} ${className}`}
      style={{
        borderColor: info.border,
        backgroundColor: info.bg
      }}
      title={`${info.name} (${info.category})`}
    >
      <ToolIcon name={name} size={isSmall ? 13 : 15} />
      <span className="font-medium tracking-tight text-slate-200 light-mode:text-slate-800">
        {name}
      </span>
      {showCategory && (
        <span className="ml-1 text-[10px] text-slate-400 font-mono opacity-80">
          · {info.category.split("/")[0].trim()}
        </span>
      )}
    </span>
  );
}

// Curated full tools breakdown by Architecture Stack
export const STACK_TOOLS = {
  Frontend: [
    { name: "React.js", role: "Component UI Architecture" },
    { name: "JavaScript (ES6+)", role: "Async / Closures / DOM" },
    { name: "Tailwind CSS", role: "Modern Utility-First Styling" },
    { name: "HTML5", role: "Semantic Web Structure" },
    { name: "CSS3", role: "Animations & Responsive Layouts" },
    { name: "Vite", role: "Blazing Fast Build & HMR Server" },
    { name: "Axios", role: "HTTP Client & Interceptors" },
    { name: "VS Code", role: "Frontend Development IDE" },
    { name: "Git", role: "Version Control & Branching" },
    { name: "REST APIs", role: "Asynchronous Service Integration" }
  ],
  Backend: [
    { name: "Java", role: "Core OOP, Multithreading & Streams" },
    { name: "Spring Boot", role: "Enterprise MVC & Microservices" },
    { name: "MySQL", role: "Relational Schema & Normalization" },
    { name: "Hibernate JPA", role: "ORM Entity Lifecycle & Mapping" },
    { name: "RESTful APIs", role: "Clean Controller Endpoints" },
    { name: "JWT Authentication", role: "Stateless Security & RBAC" },
    { name: "Postman", role: "Automated API Contract Testing" },
    { name: "Maven", role: "Dependency & Build Management" },
    { name: "IntelliJ IDEA", role: "Enterprise Java Development" },
    { name: "Git", role: "Collaborative Branch Management" }
  ],
  "Full Stack": [
    { name: "React.js", role: "Interactive Client Front End" },
    { name: "Spring Boot", role: "Robust Backend API Services" },
    { name: "Java", role: "Enterprise Backend Core" },
    { name: "MySQL", role: "Relational Transactional Storage" },
    { name: "MongoDB", role: "Document & Shipment Log Storage" },
    { name: "Blockchain / Web3", role: "Decentralized Ledger & Tracking" },
    { name: "Tailwind CSS", role: "Responsive Presentation Layer" },
    { name: "REST APIs", role: "Full-Stack Client-Server Contract" },
    { name: "Postman", role: "End-to-End Endpoint Testing" },
    { name: "Docker", role: "Microservice Containerization" },
    { name: "Git & GitHub", role: "Continuous Integration & Repos" }
  ]
};
