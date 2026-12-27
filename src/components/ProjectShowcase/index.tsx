import { useState } from 'react';

import { Reveal } from '../Reveal';
import { categories, projects } from './projects';
import type { Category } from './projects';
import styles from './style.module.scss';

type Filter = Category | 'all';

export function ProjectShowcase() {
  const [filter, setFilter] = useState<Filter>('all');

  const countFor = (id: Filter) =>
    id === 'all' ? projects.length : projects.filter(project => project.category === id).length;

  const visibleProjects = projects.filter(project => filter === 'all' || project.category === filter);
  const filters: { id: Filter; label: string }[] = [{ id: 'all', label: 'Todos os projetos' }, ...categories];

  return (
    <section className={styles.showcase}>
      <div className={styles.filters}>
        {filters.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            className={styles.filter}
            aria-pressed={filter === id}
            onClick={() => setFilter(id)}
          >
            {label} ({countFor(id)})
          </button>
        ))}
      </div>

      {visibleProjects.length === 0 && <p className={styles.empty}>Em breve.</p>}

      <div className={styles.grid}>
        {visibleProjects.map((project, index) => (
          <Reveal key={project.title} className={styles.item} delay={(index % 3) * 0.1}>
            <a
              className={styles.card}
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className={styles.browserBar}>
                <span className={styles.dot} />
                <span className={styles.dot} />
                <span className={styles.dot} />
                <span className={styles.address}>{project.href}</span>
              </div>
  
              <div className={styles.preview}>
                {project.image ? (
                  <img src={project.image} alt={`Tela do projeto ${project.title}`} loading="lazy" style={{ objectPosition: project.imagePosition }} />
                ) : (
                  <span className={styles.placeholder}>{project.title}</span>
                )}
                <span className={styles.tag}>{project.tag}</span>
              </div>
  
              <div className={styles.info}>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
              </div>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
