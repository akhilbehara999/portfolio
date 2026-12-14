export type ProjectStatus = 'Completed' | 'In Progress' | 'Beta';

export type ProjectDemoLink = {
  label: string;
  url: string;
};

export type ProjectData = {
  id: string;
  title: string;
  status: ProjectStatus;
  shortDesc: string;
  longDesc: string;
  tech: string[];
  sourceCode: string;
  demo: string;
  demoLabel?: string;
  demo2?: string;
  demo2Label?: string;
  demo3?: string;
  demo3Label?: string;
  demos?: ProjectDemoLink[];
};

export function getProjectDemoLinks(project: ProjectData): ProjectDemoLink[] {
  if (project.demos && project.demos.length > 0) {
    return project.demos;
  }
  const links: ProjectDemoLink[] = [];
  if (project.demo) {
    links.push({ label: project.demoLabel ?? 'Live Demo', url: project.demo });
  }
  if (project.demo2) {
    links.push({ label: project.demo2Label ?? 'Live Demo 2', url: project.demo2 });
  }
  if (project.demo3) {
    links.push({ label: project.demo3Label ?? 'Live Demo 3', url: project.demo3 });
  }
  return links;
}

export const projectsData: ProjectData[] = [
  {
    id: 'eye-showcase',
    title: 'Eye Showcase',
    status: 'Completed',
    shortDesc: 'Full-stack web app for eye-care professionals, with profiles, chat, jobs, and an admin panel.',
    longDesc: 'Eye Showcase brings students, eye-care professionals, trainers, and recruiters together. It includes role-based profiles, community posts, connections, chat, job applications, and a separate admin dashboard for approvals.',
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'PostgreSQL'],
    sourceCode: '',
    demo: 'https://optical-community-showcase.vercel.app/',
  },
  {
    id: 'filegym',
    title: 'FileGym',
    status: 'Completed',
    shortDesc: 'Android app for converting files and processing images offline.',
    longDesc: 'FileGym is a privacy-focused Android file utility suite that processes files entirely on-device with no servers, tracking, or external APIs. It includes universal format conversion, PDF to PPTX, Markdown rendering, PDF page extraction, JSON/CSV/XLSX conversion, image resizing and stitching, local archive creation, background processing, notifications, and dynamic themes.',
    tech: ['Flutter', 'Dart', 'Android', 'Riverpod', 'GoRouter', 'Hive'],
    sourceCode: 'https://github.com/akhilbehara999/FILEGYM',
    demo: '',
  },
  {
    id: 'break-the-game',
    title: 'Break the Game',
    status: 'Completed',
    shortDesc: 'Black-and-white Godot puzzle platformer with 25 rooms.',
    longDesc: 'A monochrome puzzle platformer built in Godot. The 25 rooms progress in difficulty, with keyboard and mobile controls and adjustable movement and jump sensitivity.',
    tech: ['Godot 4', 'GDScript'],
    sourceCode: '',
    demo: 'https://github.com/akhilbehara999/break-the-game',
    demoLabel: 'View Project',
  },
  {
    id: 'data-sanitizer',
    title: 'DataSanitizer',
    status: 'Completed',
    shortDesc: 'Web tool that cleans CSV and Excel files and reports what changed.',
    longDesc: 'A Streamlit tool that profiles uploaded tabular data, flags issues such as missing values and duplicates, previews changes, and exports cleaned files with an audit report.',
    tech: ['Python', 'Streamlit', 'Pandas'],
    sourceCode: 'https://github.com/akhilbehara999/data-analyst',
    demo: 'https://data-analyst-2sy2qrn76sjkpttm4c6g8r.streamlit.app/',
  },
  {
    id: 'sound-circle',
    title: 'Sound Circle',
    status: 'Beta',
    shortDesc: 'Android app for sharing audio between phones over Wi-Fi.',
    longDesc: 'A host shares audio with guests on the same Wi-Fi network or hotspot. The public Android build is a beta release.',
    tech: ['Android', 'Wi-Fi audio streaming'],
    sourceCode: '',
    demo: 'https://github.com/akhilbehara999/sound-circle-downloads/releases/tag/v1.4.3',
    demoLabel: 'Beta APK',
  },
  {
    id: 'team-55',
    title: 'Team 55',
    status: 'Completed',
    shortDesc: 'Team hackathon project with AI tools for resumes, interviews, and professional documents.',
    longDesc: 'CareerFlow AI is a GenAI-powered career support platform that combines specialized agents for resume optimization, interview simulation, employment contract review, and professional document generation. It uses shared context to keep career activities connected and delivers personalized recommendations, coaching, risk explanations, and polished documents through a unified workflow.',
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'FastAPI', 'LangChain', 'Gemini', 'PostgreSQL'],
    sourceCode: 'https://github.com/akhilbehara999/TEAM-55',
    demo: '',
  },
];
