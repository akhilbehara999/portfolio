import ProjectGallery from '../projects/ProjectGallery';
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Play } from 'lucide-react';
import { SiGithub } from 'react-icons/si';
import { projectsData, getProjectDemoLinks, type ProjectData, type ProjectStatus } from '../../data/projectsData';

function StatusBadge({ status }: { status: ProjectStatus }) {
  return <span className={`project-status project-status-${status === 'Completed' ? 'completed' : 'progress'}`}>{status}</span>;
}

function ProjectList({ onSelect }: { onSelect: (project: ProjectData) => void }) {
  return (
    <motion.div className="project-list" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
      {projectsData.map((project, index) => (
        <motion.article
          className="project-card"
          key={project.id}
          role="button"
          tabIndex={0}
          onClick={() => onSelect(project)}
          onKeyDown={(event) => {
            if (event.target === event.currentTarget && (event.key === 'Enter' || event.key === ' ')) {
              event.preventDefault();
              onSelect(project);
            }
          }}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: index * 0.08, ease: 'easeOut' }}
          whileTap={{ scale: 0.98 }}
          data-testid={`project-card-${project.id}`}
        >
          <div className="project-card-title-row">
            <h2>{project.title}</h2>
            <StatusBadge status={project.status} />
          </div>
          <p className="project-short-description">{project.shortDesc}</p>
          <div className="project-tags">
            {project.tech.map((tag) => <span key={tag}>{tag}</span>)}
          </div>
          <div className="project-card-footer">
            <span>View Details <span aria-hidden="true">→</span></span>
            <span className="project-card-links">
              {project.sourceCode ? (
                <a
                  href={project.sourceCode}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open ${project.title} source code`}
                  onClick={(event) => event.stopPropagation()}
                >
                  <SiGithub size={16} aria-hidden="true" />
                </a>
              ) : null}
              {project.demo ? (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open ${project.title}: ${project.demoLabel ?? 'Live Demo'}`}
                  onClick={(event) => event.stopPropagation()}
                >
                  <ExternalLink size={16} strokeWidth={1.8} aria-hidden="true" />
                </a>
              ) : null}
            </span>
          </div>
        </motion.article>
      ))}
      <a
        className="project-link-button project-link-source"
        href="https://github.com/akhilbehara999?tab=repositories"
        target="_blank"
        rel="noopener noreferrer"
      >
        <span><SiGithub size={18} aria-hidden="true" />More projects on GitHub</span>
        <ExternalLink size={16} strokeWidth={1.8} aria-hidden="true" />
      </a>
    </motion.div>
  );
}

function ProjectDetail({ project, onBack }: { project: ProjectData; onBack: () => void }) {
  return (
    <motion.div
      className="project-detail"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <button type="button" className="project-back" onClick={onBack}>
        ← Projects
      </button>
      <motion.div
        className="project-detail-heading"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
      >
        <h2>{project.title}</h2>
        <StatusBadge status={project.status} />
      </motion.div>
      <motion.div
        className="project-tags project-detail-tags"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.08, ease: 'easeOut' }}
      >
        {project.tech.map((tag) => <span key={tag}>{tag}</span>)}
      </motion.div>
      <div className="project-detail-divider" />
      <motion.div
        className="project-detail-copy"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.16, ease: 'easeOut' }}
      >
        <h3>ABOUT THIS PROJECT</h3>
        <p>{project.longDesc}</p>
      </motion.div>
      <motion.div
        className="project-detail-links"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.24, ease: 'easeOut' }}
      >
        {project.sourceCode ? (
          <motion.a
            className="project-link-button project-link-source"
            href={project.sourceCode}
            target="_blank"
            rel="noreferrer"
            whileTap={{ scale: 0.97 }}
          >
            <span><SiGithub size={18} aria-hidden="true" />Source Code</span>
            <ExternalLink size={16} strokeWidth={1.8} aria-hidden="true" />
          </motion.a>
        ) : null}
        {getProjectDemoLinks(project).map((demoLink, idx) => (
          <motion.a
            key={demoLink.url}
            className={`project-link-button project-link-demo ${idx > 0 ? 'project-link-demo-secondary' : ''}`}
            href={demoLink.url}
            target="_blank"
            rel="noreferrer"
            whileTap={{ scale: 0.97 }}
          >
            <span><Play size={18} strokeWidth={1.8} aria-hidden="true" />{demoLink.label}</span>
            <ExternalLink size={16} strokeWidth={1.8} aria-hidden="true" />
          </motion.a>
        ))}
      </motion.div>
      <ProjectGallery projectId={project.id} />
    </motion.div>
  );
}

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectData | null>(null);

  return (
    <motion.section
      className="section-content projects-section"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      data-testid="section-content-projects"
    >
      <AnimatePresence mode="wait" initial={false}>
        {selectedProject ? (
          <ProjectDetail key={selectedProject.id} project={selectedProject} onBack={() => setSelectedProject(null)} />
        ) : (
          <ProjectList key="project-list" onSelect={setSelectedProject} />
        )}
      </AnimatePresence>
    </motion.section>
  );
}