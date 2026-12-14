import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { projectImages } from '../../data/projectImages';
import './ProjectGallery.css';

export default function ProjectGallery({ projectId }: { projectId: string }) {
  const images = projectImages[projectId];
  const track = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  useEffect(() => {
    const row = track.current;
    if (!row) return;

    const updateEdges = () => {
      setEdges({
        start: row.scrollLeft <= 2,
        end: row.scrollLeft + row.clientWidth >= row.scrollWidth - 2,
      });
    };
    const observer = new ResizeObserver(updateEdges);
    observer.observe(row);
    row.addEventListener('scroll', updateEdges, { passive: true });
    updateEdges();
    return () => {
      observer.disconnect();
      row.removeEventListener('scroll', updateEdges);
    };
  }, [projectId]);

  if (!images?.length) return null;

  function slide(direction: number) {
    const row = track.current;
    const first = row?.children[0];
    const second = row?.children[1];
    if (!row || !first || !second) return;

    const step = second.getBoundingClientRect().left - first.getBoundingClientRect().left;
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
    row.scrollBy({ left: direction * step, behavior });
  }

  return (
    <section className="project-gallery" data-project={projectId} aria-label="Project gallery">
      <div className="project-gallery-header">
        <h3>Project gallery</h3>
        <div className="project-gallery-controls">
          <button type="button" aria-label="Previous image" disabled={edges.start} onClick={() => slide(-1)}>
            <ChevronLeft size={18} aria-hidden="true" />
          </button>
          <button type="button" aria-label="Next image" disabled={edges.end} onClick={() => slide(1)}>
            <ChevronRight size={18} aria-hidden="true" />
          </button>
        </div>
      </div>
      <div
        ref={track}
        className="project-gallery-track"
        tabIndex={0}
        role="group"
        aria-label="Swipe or use arrow keys to see more images"
        onKeyDown={(event) => {
          if (event.target !== event.currentTarget || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
          event.preventDefault();
          slide(event.key === 'ArrowRight' ? 1 : -1);
        }}
      >
        {images.map(({ src, alt, caption }) => (
          <figure className="project-gallery-item" key={src}>
            <img src={src} alt={alt} loading="lazy" decoding="async" />
            <figcaption>{caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
