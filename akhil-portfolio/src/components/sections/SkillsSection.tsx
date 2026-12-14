import { motion } from 'framer-motion';
import { BarChart3, Bot, Bug, FileSpreadsheet, Funnel, Plug, TestTube, Workflow } from 'lucide-react';
import {
  SiDart, SiExpress, SiFlutter, SiGit, SiGithub, SiGodotengine, SiJavascript, SiMysql,
  SiNextdotjs, SiNodedotjs, SiPandas, SiPostgresql, SiPostman, SiPython, SiReact,
  SiStreamlit, SiSupabase, SiTailwindcss, SiTypescript, SiVercel,
} from 'react-icons/si';

export const skillGroups = [
  {
    label: 'AI & Automation',
    skills: [
      { label: 'AI-assisted development', icon: Bot, color: '#AA2222' },
      { label: 'LLM API integration', icon: Plug, color: '#AA2222' },
      { label: 'Workflow automation', icon: Workflow, color: '#AA2222' },
    ],
  },
  {
    label: 'Web Development',
    skills: [
      { label: 'JavaScript', icon: SiJavascript, color: '#9B7000' },
      { label: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
      { label: 'React', icon: SiReact, color: '#087EA4' },
      { label: 'Next.js', icon: SiNextdotjs, color: '#737373' },
      { label: 'Tailwind CSS', icon: SiTailwindcss, color: '#087EA4' },
      { label: 'Node.js', icon: SiNodedotjs, color: '#43853D' },
      { label: 'Express', icon: SiExpress, color: '#737373' },
      { label: 'REST APIs', icon: SiPostman, color: '#D8531E' },
      { label: 'PostgreSQL', icon: SiPostgresql, color: '#4169E1' },
      { label: 'Supabase', icon: SiSupabase, color: '#148257' },
    ],
  },
  {
    label: 'Android & Game Development',
    skills: [
      { label: 'Flutter', icon: SiFlutter, color: '#087EA4' },
      { label: 'Dart', icon: SiDart, color: '#0175C2' },
      { label: 'Godot 4', icon: SiGodotengine, color: '#478CBF' },
      { label: 'GDScript', icon: SiGodotengine, color: '#478CBF' },
    ],
  },
  {
    label: 'Data & BI',
    skills: [
      { label: 'Python', icon: SiPython, color: '#3776AB' },
      { label: 'SQL', icon: SiMysql, color: '#4479A1' },
      { label: 'Pandas', icon: SiPandas, color: '#7054AA' },
      { label: 'Streamlit', icon: SiStreamlit, color: '#C53746' },
      { label: 'Excel', icon: FileSpreadsheet, color: '#217346' },
      { label: 'Power BI', icon: BarChart3, color: '#9B7000' },
      { label: 'Tableau', icon: BarChart3, color: '#3263B0' },
      { label: 'Data cleaning and validation', icon: Funnel, color: '#7054AA' },
    ],
  },
  {
    label: 'Development Tools & Practices',
    skills: [
      { label: 'Git', icon: SiGit, color: '#E44C30' },
      { label: 'GitHub', icon: SiGithub, color: '#181717' },
      { label: 'Vercel', icon: SiVercel, color: '#737373' },
      { label: 'Debugging', icon: Bug, color: '#AA2222' },
      { label: 'Testing', icon: TestTube, color: '#148257' },
    ],
  },
];

export default function SkillsSection() {
  let skillIndex = 0;

  return (
    <motion.section
      className="section-content skills-section"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      data-testid="section-content-skills"
    >
      {skillGroups.map((group) => (
        <section className="skill-group" key={group.label}>
          <h2 className="section-content-label">{group.label}</h2>
          <div className="skill-grid">
            {group.skills.map((skill) => {
              const index = skillIndex;
              skillIndex += 1;
              const Icon = skill.icon;
              return (
                <motion.div
                  className="skill-item"
                  key={skill.label}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.03 }}
                >
                  <span className={`skill-icon-box ${skill.label.toLowerCase() === 'github' ? 'skill-icon-github' : ''}`}>
                    <Icon size={26} color={skill.color} aria-hidden="true" />
                  </span>
                  <span>{skill.label}</span>
                </motion.div>
              );
            })}
          </div>
        </section>
      ))}
    </motion.section>
  );
}