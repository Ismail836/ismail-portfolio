import { useEffect, useState } from 'react';

async function fetchJson(url) {
  try {
    const res = await fetch(url);
    const contentType = res.headers.get('content-type') || '';
    if (!res.ok || !contentType.includes('application/json')) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [error, setError] = useState(false);
  const [trackedSlug, setTrackedSlug] = useState(null);

  useEffect(() => {
    let active = true;
    const load = async () => {
      const staticUrl = `${import.meta.env.BASE_URL}projects.json`;
      const data = (await fetchJson('/api/projects')) ?? (await fetchJson(staticUrl));
      if (!active) return;
      if (!Array.isArray(data)) {
        setError(true);
        return;
      }
      setProjects(data);
    };
    load();
    return () => {
      active = false;
    };
  }, []);

  const trackClick = async (slug) => {
    setTrackedSlug(slug);
    setTimeout(() => {
      setTrackedSlug((curr) => (curr === slug ? null : curr));
    }, 1500);

    try {
      const res = await fetch('/api/project-click', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slug }),
      });
      if (res.ok) return;
    } catch {
      /* fallback to local storage below */
    }

    try {
      const key = 'portfolioProjectClicks';
      const counts = JSON.parse(localStorage.getItem(key) || '{}');
      counts[slug] = (counts[slug] || 0) + 1;
      localStorage.setItem(key, JSON.stringify(counts));
    } catch {
      /* ignore storage errors */
    }
  };

  if (error) {
    return <p className="form-status">Unable to load projects right now.</p>;
  }

  return (
    <div className="project-grid">
      {projects.map((project) => (
        <article key={project.slug} className="glass-card project-card">
          <div>
            <p className="project-label">{project.category}</p>
            <h3 className="project-title">{project.title}</h3>
            <p className="project-description">{project.description}</p>
          </div>
          <div className="project-tags">
            {project.tags.map((tag) => (
              <span key={tag} className="project-tag">{tag}</span>
            ))}
          </div>
          <div className="project-footer">
            <a href={project.link} className="project-link" target="_blank" rel="noreferrer">View case</a>
            <button type="button" className="button button-secondary project-action" onClick={() => trackClick(project.slug)}>
              {trackedSlug === project.slug ? 'Tracked ✓' : 'Track'}
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}
