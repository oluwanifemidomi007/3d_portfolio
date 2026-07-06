import mysql from '../assets/tech/mysql.png';

import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  git,
  figma,
  docker,
  meta,
  starbucks,
  tesla,
  shopify,
  church,
  jobit,
  tripguide,
  pos,
  threejs,
} from '../assets';

export const navLinks = [
  {
    id: 'about',
    title: 'About',
  },
  {
    id: 'work',
    title: 'Work',
  },
  {
    id: 'contact',
    title: 'Contact',
  },
];

const services = [
  {
    title: 'Web Developer',
    icon: web,
  },
  {
    title: 'React & React Native Developer',
    icon: mobile,
  },
  {
    title: 'Backend Developer',
    icon: backend,
  },
  {
    title: 'Frontend Developer',
    icon: creator,
  },
];

const technologies = [
  {
    name: 'HTML 5',
    icon: html,
  },
  {
    name: 'CSS 3',
    icon: css,
  },
  {
    name: 'JavaScript',
    icon: javascript,
  },
  {
    name: 'TypeScript',
    icon: typescript,
  },
  {
    name: 'React JS',
    icon: reactjs,
  },

  {
    name: 'Tailwind CSS',
    icon: tailwind,
  },
  {
    name: 'Node JS',
    icon: nodejs,
  },
  {
    name: 'MySQL',
    icon: mysql,
  },
  {
    name: 'Three JS',
    icon: threejs,
  },
  {
    name: 'git',
    icon: git,
  },
  {
    name: 'figma',
    icon: figma,
  },
];

const experiences = [
  {
    title: 'Frontend Developer (HTML, CSS, JavaScript)',
    company_name: 'Freelance / Personal Projects',
    icon: web, // you can use any icon from your assets folder
    iconBg: '#383E56',
    date: 'Jan 2021 - Dec 2021',
    points: [
      'Built responsive and accessible websites using HTML5, CSS3, and modern JavaScript (ES6+).',
      'Worked on pixel-perfect UI implementations based on Figma and Adobe XD designs.',
      'Optimized website performance, achieving faster load times and improved SEO rankings.',
      'Ensured cross-browser compatibility and mobile-first responsive design.',
    ],
  },
  {
    title: 'React.js Developer',
    company_name: 'Open Source / Freelance Projects',
    icon: reactjs,
    iconBg: '#E6DEDD',
    date: 'Jan 2022 - Dec 2022',
    points: [
      'Developed dynamic and interactive web applications using React.js and modern component-based architecture.',
      'Integrated RESTful APIs and handled state management using Redux and Context API.',
      'Improved user experience by implementing reusable components and modular code structure.',
      'Collaborated with designers and backend developers to build end-to-end solutions.',
    ],
  },
  {
    title: 'Full-Stack Web Developer',
    company_name: 'Startup & Freelance Clients',
    icon: nodejs,
    iconBg: '#383E56',
    date: 'Jan 2023 - Present',
    points: [
      'Developed full-stack applications using React (frontend) and Node.js/Express (backend).',
      'Designed and implemented RESTful APIs and integrated MySQL for data persistence.',
      'Deployed applications to cloud platforms (Vercel, Netlify, Render) ensuring scalability and reliability.',
      'Managed complete project lifecycle from planning and architecture to deployment and maintenance.',
    ],
  },
  {
    title: 'Frontend Engineer (UI/UX Focus)',
    company_name: 'Creative Dev Studio',
    icon: figma,
    iconBg: '#E6DEDD',
    date: 'Jun 2024 - Present',
    points: [
      'Collaborated with design teams to translate complex UI/UX wireframes into fully functional, responsive web interfaces.',
      'Utilized Tailwind CSS and React to build fast, visually appealing, and user-friendly interfaces.',
      'Implemented advanced animations and transitions with Framer Motion to enhance user engagement.',
      'Conducted usability testing and implemented accessibility best practices (WCAG) to improve user experience across all devices.',
    ],
  },
];

const testimonials = [
  {
    testimonial:
      'I thought it was impossible to make a website as beautiful as our product, but Oluwanifemi proved me wrong.',
    name: 'Babatunde Femi',
    designation: 'CEO',
    company: 'Thrift Empire plc.',
    image: 'src/assets/backend.png',
  },
  {
    testimonial:
      "I've never met a web developer who truly cares about their clients' success like Oluwanifemi does.",
    name: 'Omolola Opaleke',
    designation: 'CEO',
    company: 'Onyx Kitchen & Events',
    image: 'src/assets/creator.png',
  },
  {
    testimonial:
      "After Oluwanifemi optimized our website, our traffic increased by 50%. We can't thank him enough!",
    name: 'Mary Adeola',
    designation: 'Mary Adeola',
    company: 'Beryl Glamour',
    image: 'src/assets/o-high-resolution-logo.png',
  },
];

const projects = [
  {
    name: 'Church Attendance, Finance Manager and Bulk Message Sender',
    description:
      'Web-based platform that allows church officials to manage, send messages, and track financial records of the church.',
    tags: [
      {
        name: 'react',
        color: 'blue-text-gradient',
      },
      {
        name: 'node.js',
        color: 'green-text-gradient',
      },
      {
        name: 'tailwindcss',
        color: 'pink-text-gradient',
      },
    ],
    image: church,
    source_code_link: 'https://github.com/',
  },
  {
    name: 'POS Application',
    description:
      'Web application that enables users to purchase and track records of goods they purchased and also allows them to chose the quantity of goods they want to purchase.',
    tags: [
      {
        name: 'react',
        color: 'blue-text-gradient',
      },
      {
        name: 'node.js',
        color: 'green-text-gradient',
      },
      {
        name: 'tailwindcss',
        color: 'pink-text-gradient',
      },
    ],
    image: pos,
    source_code_link: 'https://github.com/',
  },
  {
    name: 'Trip Guide',
    description:
      'A comprehensive travel booking platform that allows users to book flights, hotels, and rental cars, and offers curated recommendations for popular destinations.',
    tags: [
      {
        name: 'react',
        color: 'blue-text-gradient',
      },
      {
        name: 'node.js',
        color: 'green-text-gradient',
      },
      {
        name: 'tailwindcss',
        color: 'pink-text-gradient',
      },
    ],
    image: tripguide,
    source_code_link: 'https://github.com/',
  },
];

export { services, technologies, experiences, testimonials, projects };
