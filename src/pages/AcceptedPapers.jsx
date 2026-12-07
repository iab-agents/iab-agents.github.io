import { useEffect, useRef, useState } from 'react';
import {
  acceptedPapers,
  competitionOpenReviewUrl,
  competitionOverview,
  competitionPapers,
  openReviewUrl,
  paperThemes,
  reviewStats,
} from '../data/siteData';
import paperFullTextUrl from '../data/paperFullTextUrl';
import paperMaterials from '../data/paperMaterials.json';
import PaperResources from '../components/PaperResources';
import renderPage from './renderPage';

function preparePaper(paper) {
  const materials = paperMaterials[paper.id];
  const openReviewPdf = paperFullTextUrl(paper.forumUrl);
  const authorPdf = paperFullTextUrl(materials?.paper);
  const isArxiv = authorPdf && /(^|\.)arxiv\.org$/i.test(new URL(authorPdf).hostname);
  const links = [
    ['openreview', 'OpenReview PDF', openReviewPdf],
    [isArxiv ? 'arxiv' : 'paper', isArxiv ? 'arXiv PDF' : 'Author-provided paper', authorPdf !== openReviewPdf ? authorPdf : null],
    ['poster', 'Poster', materials?.poster],
    ['video', 'Video', materials?.video],
  ].filter(([, , href]) => href);
  const abstract = materials?.abstract;
  const uniqueUrls = new Set(links.map(([, , href]) => href));
  return {
    ...paper,
    abstract,
    links,
    titleUrl: openReviewPdf ?? authorPdf,
    resourceCount: uniqueUrls.size + Number(Boolean(abstract)),
  };
}

function groupPaperTopics(trackId, papers) {
  const byTopic = new Map();
  for (const paper of papers) {
    const key = paper.topic ?? 'other';
    const theme = paperThemes.find(({ id, mergedTopic }) => id === key || mergedTopic === key);
    const id = `${trackId}-${theme?.id ?? key}`;
    if (!byTopic.has(id)) {
      byTopic.set(id, {
        id,
        previousId: theme?.mergedTopic && `${trackId}-${theme.mergedTopic}`,
        title: theme?.title ?? 'Other Papers',
        papers: [],
      });
    }
    byTopic.get(id).papers.push(paper);
  }
  for (const topic of byTopic.values()) {
    topic.papers.sort((a, b) => b.resourceCount - a.resourceCount);
  }
  return Array.from(byTopic.values()).sort((a, b) => a.title.localeCompare(b.title, 'en'));
}

const tracks = [
  { id: 'main-track', title: 'Main Track', papers: acceptedPapers, submissions: reviewStats.submissions, submissionsLabel: 'valid submissions' },
  { id: 'competition-track', title: 'Competition Track', papers: competitionPapers, submissions: reviewStats.competitionSubmissions, submissionsLabel: 'submissions', overview: competitionOverview },
].map(track => {
  const papers = track.papers.map(preparePaper);
  return {
    ...track,
    papers,
    topics: groupPaperTopics(track.id, papers),
    overview: track.overview && preparePaper(track.overview),
  };
});

function ReviewStats({ accepted, submissions, submissionsLabel }) {
  if (!accepted) return null;
  const rate = `${((accepted / submissions) * 100).toFixed(2)}%`;
  return <p className="paper-stats-inline">({submissions} {submissionsLabel}, {accepted} accepted, {rate} acceptance rate)</p>;
}

function PaperList({ papers }) {
  if (!papers.length) {
    return <p className="muted-note">The list of accepted papers will be posted here soon.</p>;
  }

  return (
    <ol className="paper-list">
      {papers.map(({ id, title, authors, track, titleUrl, links, abstract }) => (
        <li key={id} id={id}>
          <div className="paper-heading">
            <span className="paper-title">
              {titleUrl ? <a href={titleUrl} target="_blank" rel="noopener noreferrer">{title}</a> : title}
            </span>
            <PaperResources title={title} links={links} />
          </div>
          {authors && <span className="paper-authors">{authors}</span>}
          {track && <span className="paper-track">{track}</span>}
          {abstract && (
            <details className="detail-bubble paper-abstract" open>
              <summary>Abstract</summary>
              <p>{abstract}</p>
            </details>
          )}
        </li>
      ))}
    </ol>
  );
}

function PaperTopicIndex() {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState(tracks[0].id);
  const nav = useRef(null);
  const toggle = useRef(null);
  const menu = useRef(null);

  useEffect(() => {
    const headings = tracks.flatMap(({ id, topics }) => [
      document.getElementById(id),
      ...topics.map(topic => document.getElementById(topic.id)),
    ]);
    function updateCurrent() {
      const readingLine = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)
        + parseFloat(getComputedStyle(headings[0]).scrollMarginTop) + 1;
      const atEnd = Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight;
      const current = atEnd ? headings.at(-1) : headings.findLast(heading => heading.getBoundingClientRect().top <= readingLine);
      setActiveId((current ?? headings[0]).id);
    }
    updateCurrent();
    window.addEventListener('scroll', updateCurrent, { passive: true });
    window.addEventListener('resize', updateCurrent);
    return () => {
      window.removeEventListener('scroll', updateCurrent);
      window.removeEventListener('resize', updateCurrent);
    };
  }, []);

  useEffect(() => {
    const list = menu.current;
    if (!list.clientHeight || list.scrollHeight <= list.clientHeight) return;
    const active = list.querySelector('[aria-current="location"]').getBoundingClientRect();
    const viewport = list.getBoundingClientRect();
    if (active.top < viewport.top) list.scrollTop += active.top - viewport.top;
    else if (active.bottom > viewport.bottom) list.scrollTop += active.bottom - viewport.bottom;
  }, [activeId, open]);

  useEffect(() => {
    if (!open) return;
    function closeOutside(event) {
      if (!nav.current.contains(event.target)) setOpen(false);
    }
    document.addEventListener('pointerdown', closeOutside);
    return () => document.removeEventListener('pointerdown', closeOutside);
  }, [open]);

  return (
    <nav ref={nav} className="paper-topic-index" aria-label="Paper tracks and themes"
      onBlur={event => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={event => {
        if (open && event.key === 'Escape') {
          setOpen(false);
          toggle.current.focus();
        }
      }}
    >
      <button ref={toggle} type="button" className="paper-topic-toggle" aria-expanded={open}
        aria-controls="paper-theme-links" onClick={() => setOpen(!open)}>
        Tracks and themes
      </button>
      <div ref={menu} className="paper-topic-groups" id="paper-theme-links">
        {tracks.map(({ id, title, papers, topics }) => (
          <div className="paper-topic-group" key={id}>
            <h3>
              <a href={`#${id}`} aria-current={id === activeId ? 'location' : undefined} onClick={() => setOpen(false)}>
                {title} <span className="paper-topic-count">({papers.length})</span>
              </a>
            </h3>
            <ol aria-label={`${title} themes`}>
              {topics.map((topic, index) => (
                <li key={topic.id}>
                  <a href={`#${topic.id}`} aria-current={topic.id === activeId ? 'location' : undefined}
                    onClick={() => setOpen(false)}>
                    <span className="paper-topic-number">{index + 1}.</span>
                    <span>{topic.title} <span className="paper-topic-count">({topic.papers.length})</span></span>
                  </a>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </nav>
  );
}

function PaperTopics({ topics, papers }) {
  if (!topics.length) return <PaperList papers={papers} />;

  return (
    <div>
      {topics.map(({ id, previousId, title, papers }, index) => (
        <section key={id} id={previousId} className="paper-topic" aria-labelledby={id}>
          <h3 id={id} className="paper-topic-heading" tabIndex={-1}>
            <span className="paper-theme-label">Theme {index + 1}</span>{' '}{title}
          </h3>
          <PaperList papers={papers} />
        </section>
      ))}
    </div>
  );
}

renderPage('/accepted-papers/', {
  eyebrow: 'IAB @ NeurIPS 2026',
  title: 'Accepted Papers',
  headerLinks: (
    <nav className="event-links" aria-label="OpenReview venues">
      <a href={openReviewUrl} target="_blank" rel="noopener noreferrer">Main Track on OpenReview</a>
      <a href={competitionOpenReviewUrl} target="_blank" rel="noopener noreferrer">Competition Track on OpenReview</a>
    </nav>
  ),
  children: (
    <div className="container accepted-papers">
      <div className="paper-topic-layout">
        <PaperTopicIndex />
        <div>
          {tracks.map(({ id, title, papers, topics, submissions, submissionsLabel, overview }) => (
            <section key={id} id={id} className="paper-track-section" tabIndex={-1} aria-labelledby={`${id}-heading`}>
              <header>
                <h2 id={`${id}-heading`}>{title}</h2>
                <ReviewStats accepted={papers.length} submissions={submissions} submissionsLabel={submissionsLabel} />
              </header>
              {overview && (
                <div className="competition-overview">
                  <h3>Competition overview</h3>
                  <PaperList papers={[overview]} />
                </div>
              )}
              <PaperTopics topics={topics} papers={papers} />
            </section>
          ))}
        </div>
      </div>
    </div>
  ),
});
