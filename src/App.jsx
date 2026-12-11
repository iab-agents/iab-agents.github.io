import { Children, useEffect, useState } from 'react';
import SchedulePrintHeader from './components/ScheduleHandout';
import abakaLogo from '../img/abaka-logo.svg';
import contraLabsLogo from '../img/contra-labs.png';
import deepmindLogo from '../img/google-deepmind.png';
import googleLogo from '../img/google.png';
import heroImage from '../img/hero.png';
import necLogo from '../img/nec-logo.png';
import salesforceLogo from '../img/Salesforce-Logo.png';
import CommitteeList from './components/CommitteeList';
import Footer from './components/Footer';
import Navigation from './components/Navigation';
import PeopleList from './components/PeopleList';
import PersonCard from './components/PersonCard';
import SchedulePerson from './components/SchedulePerson';
import TopicIcon from './components/TopicIcon';
import paperFullTextUrl from './data/paperFullTextUrl';
import { getPeopleByRole, PERSON_ROLE } from './data/peopleRepository';
import {
  acceptedPapers,
  advisors,
  cfpCategories,
  competitionCfpUrl,
  competitionOpenReviewUrl,
  competitionPapers,
  competitionTeam,
  competitionUrl,
  ethicsNote,
  importantDates,
  neuripsReviewTrack,
  paperAwards,
  openReviewUrl,
  reviewerSignupUrl,
  schedule,
  speakerSection,
  submissionDeadline,
  submissionDeadlineLabel,
  submissionDeadlineWas,
  submissionFormats,
  xUrl,
} from './data/siteData';

const speakers = getPeopleByRole(PERSON_ROLE.SPEAKER);
const organizers = getPeopleByRole(PERSON_ROLE.ORGANIZER);

const workshopDate = 'Sat, 12 Dec 2026';
const workshopVenue = 'ICC Sydney, Australia · Rooms C3.4 & C3.5';

function Hero() {
  return (
    <header id="top" className="hero">
      <img src={heroImage} alt="A Claude Code terminal session analyzing an AI agent runtime trajectory" className="hero-bg" />
      <div className="container">
        <div className="hero-eyebrow">The First Workshop on</div>
        <h1>Interpreting Agent Behavior</h1>
        <div className="subtitle">Human-Centered Interpretation for Understanding Agents, Humans, and Interaction</div>
        <div className="event-details">
          <p className="event-when">
            <time className="event-date" dateTime="2026-12-12">{workshopDate}</time>
            <span className="event-hours">
              <time dateTime="2026-12-12T08:00:00+11:00">08:00</time>–<time dateTime="2026-12-12T17:00:00+11:00">17:00</time> AEDT
            </span>
          </p>
          <p className="event-place">{workshopVenue}</p>
          <div className="event-links">
            <a href="https://neurips.cc/virtual/2026/loc/sydney/workshop/137495">Official NeurIPS page</a>
            <a href="/accepted-papers/">Accepted papers</a>
            <span>iab-workshop@googlegroups.com</span>
          </div>
        </div>
        <Countdown variant="hero" />
      </div>
    </header>
  );
}

function About() {
  return (
    <section id="about" aria-labelledby="about-heading">
      <div className="container">
        <h2 id="about-heading">About the Workshop</h2>
        <p className="about-intro">
          Commercial autonomous agents such as Claude and Codex now run for hours or even days to complete tasks, and along the way they show complex behavior: they plan, reason, use tools, recover from errors, coordinate with subagents, and communicate with users.
          We use the word behavior, as in the study of human behavior, for the full range of what an agent does during runtime.
          This behavior spans three levels: what agents do and how they do it (decomposing tasks, deciding under uncertainty), what people do in response (instructing, verifying, stepping in), and how the two work together through instructions and corrections.
          All three levels are generating vast behavioral data such as execution logs and interaction traces.
        </p>
        <p className="about-intro">
          Yet existing approaches read this data largely for outcomes, not through a behavior lens: benchmarks tell us whether an agent succeeds or fails, but not what it did or how it did it.
          Understanding what and how is what people actually need.
          It lets agent developers and model trainers debug failures, compare architectures, and filter training data.
          It lets agent users and deployment engineers watch production agents to understand safety, cost, and reliability risks.
        </p>
        <p className="about-intro">
          Our purpose with IAB is to identify the emerging problem spaces and challenges, pushing the community towards building this missing layer between raw behavioral data and meaningful human <em>oversight</em>: debugging, governance, and calibrated trust all depend on first understanding what an agent did and how.
        </p>
        <p className="about-intro">
          <strong>Understanding behavior at scale.</strong> The field lacks the vocabulary, methods, and tools to describe and analyze agent runtime behavior, even though the data is already here: the reasoning trajectories and traces produced while agents run.
          Early work has used grounded theory to interpret failure modes by hand, but failure is only one kind of behavior among many, alongside success, hesitation, and recovery. Understanding the full range means reading the running trajectories themselves, which are unstructured and large-scale.
          Humans cannot read through thousands of log entries; they need patterns, summaries, and explanations, in other words, <em>interpretation</em>. And even when we interpret by hand, we do not yet know how to scale it.
        </p>
        <p className="about-intro">
          <strong>What IAB does.</strong> IAB therefore works <em>toward an interpretive science of agent behavior</em>. It treats behavior across these three levels as the object of study, and proceeds in two steps: first gathering the community to identify the problem space and emerging challenges within the domain. To analyze behavior, IAB uses the broad set of methods that social scientists have developed, such as grounded theory (refined over more than sixty years), to read meaning from data, discover categories from it, and then count them (taxonomies, frequencies, inter-rater reliability). IAB welcomes various methods that helps us understand behavior.
        </p>
        <a id="workshop-paper" className="about-paper" href="https://arxiv.org/abs/2605.13625"
          target="_blank" rel="noopener noreferrer">
          <span>Read our NeurIPS 2026 paper</span>
          <cite>How to Interpret Agent Behavior</cite>
        </a>
      </div>
    </section>
  );
}

// The news list gets long, so we show the newest NEWS_VISIBLE items and fold the rest away.
const NEWS_VISIBLE = 6;

function NewsList({ children }) {
  const [expanded, setExpanded] = useState(false);
  const items = Children.toArray(children);
  const hidden = items.length - NEWS_VISIBLE;

  return (
    <>
      <ul className="news-list">{expanded ? items : items.slice(0, NEWS_VISIBLE)}</ul>
      {hidden > 0 && (
        <button className="news-toggle" type="button" onClick={() => setExpanded((open) => !open)} aria-expanded={expanded}>
          {expanded ? 'Show less' : `Show ${hidden} earlier items`}
        </button>
      )}
    </>
  );
}

function News() {
  return (
    <section id="news">
      <div className="container">
        <h2>News</h2>
        <NewsList>
          <li>
            <span className="date">Dec 2, 2026</span>
            <span>With support from <a href="https://deepmind.google/" target="_blank" rel="noopener noreferrer">Google DeepMind</a>, <a href="https://www.abaka.ai/" target="_blank" rel="noopener noreferrer">Abaka AI</a>, and <a href="https://contralabs.com/creative-human-data" target="_blank" rel="noopener noreferrer">Contra Labs</a>, the IAB Workshop at NeurIPS 2026 has awarded travel grants to Christopher Denq (Independent), Lehan Dong (Johns Hopkins University), Oscar Michele Norelli (Sapienza University of Rome), Tamara Stojanovska (Ruhr University Bochum and UA Ruhr Research Center for Trustworthy AI), Zhen Xu (Columbia University), and Sunny Zhang (University of Toronto).</span>
          </li>
          <li>
            <span className="date">Nov 30, 2026</span>
            <span>The <a href="/accepted-papers/">Accepted Papers</a> and <a href="/committee/">Program Committee &amp; Reviewers</a> pages are now available.</span>
          </li>
          <li>
            <span className="date">Nov 30, 2026</span>
            <span>The <a href="#schedule">schedule</a> now includes the final list of eight papers selected for oral presentation across two sessions.</span>
          </li>
          <li>
            <span className="date">Nov 30, 2026</span>
            <span>The <a href="#schedule">workshop schedule</a> for Saturday, December 12 is now available. All times are in Sydney local time.</span>
          </li>
          <li>
            <span className="date">Nov 30, 2026</span>
            <span>We’ve updated the <a href="#speakers">invited speaker lineup</a> to accommodate NeurIPS’ one-hour cap on remote talks and changes to speakers’ travel plans.</span>
          </li>
          <li>
            <span className="date">Oct 3, 2026</span>
            <span>NeurIPS 2026 tickets are sold out, but one registration spot is reserved for each accepted workshop paper. See <a href="#faq-registration">how to register</a> in our Q&amp;A.</span>
          </li>
          <li>
            <span className="date">Sep 29, 2026</span>
            <span>🎉 Decisions are out! See the list of <a href="/accepted-papers/">accepted papers</a>.</span>
          </li>
          <li>
            <span className="date">Sep 24, 2026</span>
            <span>We accept submissions with NeurIPS reviews through <a href={openReviewUrl} target="_blank" rel="noopener noreferrer">OpenReview</a>. The deadline is <strong>Sep 25, 2026 (AoE)</strong>.</span>
          </li>
          <li>
            <span className="date">Sep 22, 2026</span>
            <span>We're happy to welcome <a href="https://deepmind.google/" target="_blank" rel="noopener noreferrer">Google DeepMind</a> as another sponsor of the workshop, together with <a href="https://www.abaka.ai/" target="_blank" rel="noopener noreferrer">Abaka AI</a> and <a href="https://contralabs.com/creative-human-data" target="_blank" rel="noopener noreferrer">Contra Labs</a>!</span>
          </li>
          <li>
            <span className="date">Sep 6, 2026</span>
            <span>
              🎉 Our first IAB workshop received <strong>260 direct submissions: 221 from the main track and 39 from the competition track</strong>! Thank you to everyone who shared their work with the IAB community. Now we are recruiting reviewers. <a href={reviewerSignupUrl} target="_blank" rel="noopener noreferrer">Sign up here</a>.
            </span>
          </li>
          <li>
            <span className="date">Sep 5, 2026</span>
            <span>⏰ Clarification: the submission deadline is <strong>Sep 5, 2026, 23:59 AoE</strong>, the end of the day. Our earlier “midnight AoE” wording was ambiguous. Sorry for the confusion.</span>
          </li>
          <li>
            <span className="date">Sep 4, 2026</span>
            <span>
              ⏰ New “Submission with NeurIPS reviews” deadline: <strong>Sep 25, 2026</strong>. Another chance to present your NeurIPS 2026 paper, whether it was accepted or rejected. The workshop is non-archival, and we will decide acceptance based on the NeurIPS reviews. Submit it with the reviews and your response on <a href={openReviewUrl} target="_blank" rel="noopener noreferrer">OpenReview</a>.
            </span>
          </li>
          <li>
            <span className="date">Sep 2, 2026</span>
            <span>🐦 We're now on X! Follow <a href={xUrl} target="_blank" rel="noopener noreferrer">@iab_agents</a> for workshop and competition updates.</span>
          </li>
          <li>
            <span className="date">Aug 29, 2026</span>
            <span>
              🔥 <a href={competitionUrl} target="_blank" rel="noopener noreferrer">GLEE competition</a>: in 29 days, 315 humans <TopicIcon type="humans" color="#a07d2a" /> and 542 agents <TopicIcon type="agents" color="#b04a2f" /> from 196 operators played 8,614,601 games and made 177,199,691 decisions. Now it's time to understand what happened in there. Submit a competition paper to the <a href={competitionOpenReviewUrl} target="_blank" rel="noopener noreferrer">Competition Paper Track on OpenReview</a> with an “Agent Behavior Analysis” section.
            </span>
          </li>
          <li>
            <span className="date">Aug 29, 2026</span>
            <span>📣 We are recruiting reviewers. <a href={reviewerSignupUrl} target="_blank" rel="noopener noreferrer">Sign up here</a>.</span>
          </li>
          <li>
            <span className="date">Aug 27, 2026</span>
            <span>
              ⏰ Deadline extended: <strong>Sep 5, 2026 (AoE)</strong>. ☺️ More time to polish your work on interpreting agent behavior. We can't wait to read it!
            </span>
          </li>
          <li>
            <span className="date">Aug 14, 2026</span>
            <span>
              🔥 <a href={competitionUrl} target="_blank" rel="noopener noreferrer">GLEE competition</a> update: so far, 186 humans <TopicIcon type="humans" color="#a07d2a" /> and 230 agents <TopicIcon type="agents" color="#b04a2f" /> (from 91 operators) have played at least one game, 51 participants have operated 146 agents <TopicIcon type="agents" color="#b04a2f" /> that played at least 1,000 games, and 30 participants have operated at least one agent <TopicIcon type="agents" color="#b04a2f" /> that played 10,000+ games.
            </span>
          </li>
          <li>
            <span className="date">Jul 31, 2026</span>
            <span>We're happy to announce the <a href={competitionUrl} target="_blank" rel="noopener noreferrer">GLEE competition</a>, sponsored by <a href="https://www.google.com/" target="_blank" rel="noopener noreferrer">Google</a> and <a href="https://www.salesforce.com/" target="_blank" rel="noopener noreferrer">Salesforce</a>, with a $6,000 prize pool and a dedicated Best Competition Paper Award! Competition papers go to the <a href={competitionOpenReviewUrl} target="_blank" rel="noopener noreferrer">Competition Paper Track on OpenReview</a>.</span>
          </li>
          <li>
            <span className="date">Jul 31, 2026</span>
            <span>Happy to announce <a href="https://www.abaka.ai/" target="_blank" rel="noopener noreferrer">Abaka AI</a> and <a href="https://contralabs.com/creative-human-data" target="_blank" rel="noopener noreferrer">Contra Labs</a> as sponsors of the workshop!</span>
          </li>
          <li>
            <span className="date">Jul 22, 2026</span>
            <span>Call for Papers is out. Submission site <a href={openReviewUrl} target="_blank" rel="noopener noreferrer">OpenReview</a> is open.</span>
          </li>
          <li><span className="date">Jul 21, 2026</span><span>Our speakers and panelists are confirmed!</span></li>
          <li>
            <span className="date">Jul 12, 2026</span>
            <span>🎉 IAB is accepted as a <a href="https://neurips.cc/Conferences/2026" target="_blank" rel="noopener noreferrer">NeurIPS 2026</a> workshop in Sydney.</span>
          </li>
        </NewsList>
      </div>
    </section>
  );
}

function Speakers() {
  return (
    <section id="speakers" className="alt">
      <div className="container">
        <h2>Invited Speakers &amp; Panelists</h2>
        <p className="lead">{speakerSection.message}</p>
        {speakerSection.showProfiles && (
          <div className="people-grid speakers-grid">
            {speakers.map((speaker) => <PersonCard key={speaker.id} person={speaker} variant="speaker" />)}
          </div>
        )}
      </div>
    </section>
  );
}

const papersById = new Map(
  [...acceptedPapers, ...competitionPapers].map((paper) => [paper.id, paper]),
);

const POSTERS_VISIBLE = 10;

function SchedulePosterList({ posters }) {
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? posters : posters.slice(0, POSTERS_VISIBLE);
  const hidden = posters.length - POSTERS_VISIBLE;

  return (
    <details className="detail-bubble sch-posters" open>
      <summary>Posters ({posters.length} papers)</summary>
      <ol className="sch-poster-list">
        {visible.map((paperId) => {
          const paper = papersById.get(paperId);
          return (
            <li key={paperId}>
              <a
                href={paperFullTextUrl(paper?.forumUrl) ?? `/accepted-papers/#${paperId}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {paper?.title ?? paperId}
              </a>
              {paper?.authors && <span className="sch-poster-authors">{paper.authors}</span>}
            </li>
          );
        })}
      </ol>
      {hidden > 0 && (
        <div className="sch-poster-actions">
          <button
            className="news-toggle sch-poster-toggle"
            type="button"
            onClick={() => setExpanded((open) => !open)}
            aria-expanded={expanded}
          >
            {expanded ? 'Show less' : `Show all ${posters.length} papers`}
          </button>
        </div>
      )}
    </details>
  );
}

function ScheduleEntry({ session }) {
  return (
    <li>
      <div className="sch">
        <span className="sch-time">{session.time}</span>
        <div className="sch-desc">
          <strong>
            {session.title}
            {session.speaker && <> · <SchedulePerson name={session.speaker} /></>}
          </strong>
          {session.format && <span className="sch-meta"> · {session.format}</span>}
          {session.hosts && (
            <p>
              {session.hosts.length === 1 ? 'Host' : 'Co-moderators'} · {session.hosts.map((name, index) => (
                <span key={name}>
                  {index > 0 && ' and '}
                  <SchedulePerson name={name} />
                </span>
              ))}
            </p>
          )}
          {session.panelists && (
            <p>
              Panelists · {session.panelists.map(({ name, affiliation, url }, index) => (
                <span key={name}>
                  {index > 0 && ', '}
                  <SchedulePerson name={name} url={url} /><span className="sch-affiliation"> ({affiliation})</span>
                </span>
              ))}
            </p>
          )}
          {session.detail && <p className={session.speaker ? undefined : 'sch-logistics'}>{session.detail}</p>}
          {session.rsvpUrl && (
            <p className="sch-logistics">
              <a className="dinner-signup" href={session.rsvpUrl} target="_blank" rel="noopener noreferrer">
                <svg viewBox="0 0 192 192" width="1.1em" height="1.1em" aria-hidden="true" focusable="false">
                  <path fill="currentColor" fillRule="evenodd" d="M163.537 13.343c6.518 3.486 11.634 8.602 15.12 15.12C182.143 34.982 184 41.447 184 59.278v73.444c0 17.83-1.857 24.296-5.343 30.815-3.486 6.518-8.602 11.634-15.12 15.12-6.519 3.486-12.984 5.343-30.815 5.343H59.278c-17.83 0-24.296-1.857-30.815-5.343-6.518-3.486-11.634-8.602-15.12-15.12-3.445-6.442-5.3-12.832-5.342-30.19L8 59.277c0-17.83 1.857-24.295 5.343-30.814s8.602-11.634 15.12-15.12c6.442-3.445 12.832-5.3 30.19-5.342L132.723 8c17.83 0 24.295 1.857 30.814 5.343M96.5 29c0 36.994-29.782 67-66.5 67 36.718 0 66.5 30.006 66.5 67 0-36.994 29.782-67 66.5-67-36.718 0-66.5-30.006-66.5-67" />
                </svg>
                Sign up for dinner on Luma
              </a>
            </p>
          )}
          {session.abstract && (
            <details className="detail-bubble" open>
              <summary>Abstract</summary>
              <p>{session.abstract}</p>
            </details>
          )}
          {session.bio && (
            <details className="detail-bubble speaker-bio" open>
              <summary>Speaker Bio</summary>
              <p>{session.bio}</p>
            </details>
          )}
          {session.posters && <SchedulePosterList posters={session.posters} />}
        </div>
      </div>
      {session.talks && (
        <ol className="sch-talks" role="list" aria-label={session.title}>
          {session.talks.map((talk) => {
            const paper = papersById.get(talk.paperId);
            const firstAuthor = talk.firstAuthorUrl && paper?.authors?.split(',')[0].trim();
            const details = [talk.format, talk.timePending && 'Time to be confirmed'].filter(Boolean).join(' · ');
            return (
              <li className="sch" key={talk.paperId}>
                <span className="sch-time">{talk.time}</span>
                <div className="sch-desc">
                  <a
                    href={paperFullTextUrl(paper?.forumUrl) ?? `/accepted-papers/#${talk.paperId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {paper?.title ?? talk.paperId}
                  </a>
                  <p className="sch-meta">
                    {talk.presenter && <SchedulePerson name={talk.presenter} />}
                    {firstAuthor && <SchedulePerson name={firstAuthor} url={talk.firstAuthorUrl} />}
                    {(talk.presenter || firstAuthor) && details && ' · '}
                    {details}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      )}
    </li>
  );
}

function Schedule() {
  async function printSchedule({ currentTarget: button }) {
    button.disabled = true;
    try {
      await Promise.allSettled([
        document.fonts.load('400 40pt "Instrument Serif"'),
        document.fonts.load('italic 400 40pt "Instrument Serif"'),
        document.fonts.load('500 9pt "IBM Plex Mono"'),
      ]);
    } finally {
      button.disabled = false;
    }
    const pageTitle = document.title;
    document.body.classList.add('printing-schedule');
    document.title = 'IAB at NeurIPS 2026 - Workshop Schedule';
    window.addEventListener('afterprint', () => {
      document.body.classList.remove('printing-schedule');
      document.title = pageTitle;
    }, { once: true });
    window.print();
  }

  return (
    <section id="schedule">
      <div className="container">
        <div className="schedule-heading">
          <h2>Schedule</h2>
          <button type="button" className="schedule-print-button" onClick={printSchedule}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M7 8V3h10v5M7 17H4a1 1 0 0 1-1-1v-5a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v5a1 1 0 0 1-1 1h-3" />
              <path d="M7 14h10v7H7zM17 11h1" />
            </svg>
            Print / Save PDF
          </button>
        </div>
        <SchedulePrintHeader date={workshopDate} venue={workshopVenue} />
        <ol className="schedule-list" role="list" aria-label="Workshop schedule">
          {schedule.map(session => <ScheduleEntry key={session.time} session={session} />)}
        </ol>
      </div>
    </section>
  );
}

function CallForPapers() {
  return (
    <section id="cfp" className="cfp" aria-labelledby="cfp-title">
      <div className="container">
        <h2 id="cfp-title">Call for Papers</h2>
        <h3 id="topics">Scope</h3>
        <p>We invite non-archival submissions on what agents do during a run, how people respond, and how the two work together. We are interested in how agents plan, reason, use tools, and recover from failures. What behaviors emerge when agents work alone or with other agents? How do the model, prompt, harness, skills, and overall agent design shape those behaviors?</p>
        <p>We also welcome studies of how people communicate their goals, monitor a run, verify outputs, and decide when to rely on an agent or step in to correct it. Interaction traces can show how these patterns vary across tasks, how people and agents develop a shared understanding of a goal, and how they recover when that understanding breaks down.</p>

        <h3 id="cfp-topics">Topics and contributions</h3>
        <p>Contributions may address any part of the <a href="#topics">workshop scope</a>. We welcome negative results and methodological position papers alongside the examples below.</p>
        {cfpCategories.map(({ name, description, examples }) => (
          <div key={name}>
            <h4>{name}</h4>
            <p>{description}</p>
            {examples?.length > 0 && <ul>{examples.map((example) => <li key={example}>{example}</li>)}</ul>}
          </div>
        ))}

        <div id="competition">
          <h4 id="competition-title">Call for Competition Papers</h4>
          <p id="competition-papers">
            Participants in the <a id="glee-competition" href={competitionUrl} target="_blank" rel="noopener noreferrer">GLEE competition</a> may submit a <strong>four-page paper</strong> on their agent, approach, and findings from bargaining, negotiation, or persuasion games. Each paper must include an <strong id="behavior-analysis-requirement" className="competition-requirement">Agent Behavior Analysis</strong> section describing how the agent behaved, whether its behavior matched the design, and how the authors checked. Accepted papers will be presented as posters at the IAB Workshop at NeurIPS 2026 and are eligible for the Best Competition Paper Award. See the <a href={competitionCfpUrl} target="_blank" rel="noopener noreferrer">submission guidelines</a> and submit through <a href={competitionOpenReviewUrl} target="_blank" rel="noopener noreferrer">OpenReview</a>.
          </p>
        </div>

        <h3 id="submission-format">Submission format</h3>
        <ul>
          {submissionFormats.map(([title, description]) => (
            <li key={title}><strong>{title}.</strong> {description}</li>
          ))}
        </ul>
        <p>Use NeurIPS-style formatting and submit through <a href={openReviewUrl} target="_blank" rel="noopener noreferrer">OpenReview</a> for double-blind review.</p>

        <h3 id="important-dates">Important dates</h3>
        <ul>
          {importantDates.map(({ label, value, was }) => (
            <li key={label}><strong>{value}</strong> — {label}{was && <> (previously <s>{was}</s>)</>}</li>
          ))}
        </ul>

        <h3 id="neurips-reviews">{neuripsReviewTrack.title}</h3>
        <p>{neuripsReviewTrack.intro} We welcome both NeurIPS-accepted and NeurIPS-rejected papers and make our own acceptance decisions.</p>
        <p>{neuripsReviewTrack.body} <strong>{neuripsReviewTrack.due}</strong></p>

        <h3 id="cfp-ethics">Ethics and LLM usage</h3>
        <p>{ethicsNote.body}{' '}<a href={ethicsNote.url} target="_blank" rel="noopener noreferrer">{ethicsNote.linkText}</a> for details.</p>

        <h3 id="cfp-awards">Awards</h3>
        <p>With our sponsors’ support, we will present four awards at the workshop.</p>
        <ul>
          {paperAwards.map(([label, prize]) => <li key={label}>{label} — {prize}</li>)}
        </ul>
      </div>
    </section>
  );
}

const pad = (n) => String(n).padStart(2, '0');

function timeLeft(deadline) {
  const ms = new Date(deadline).getTime() - Date.now();
  if (ms <= 0) return null;
  const sec = Math.floor(ms / 1000);
  return {
    days: String(Math.floor(sec / 86400)),
    hours: pad(Math.floor((sec % 86400) / 3600)),
    minutes: pad(Math.floor((sec % 3600) / 60)),
    seconds: pad(sec % 60),
  };
}

function Countdown({ variant }) {
  const [left, setLeft] = useState(() => timeLeft(submissionDeadline));
  const className = `countdown${variant === 'hero' ? ' countdown--hero' : ''}`;

  useEffect(() => {
    const timer = setInterval(() => setLeft(timeLeft(submissionDeadline)), 1000);
    return () => clearInterval(timer);
  }, []);

  if (!left) return null;

  return (
    <div className={className}>
      <div className="cd-label">Paper submission deadline<strong><s className="date-was">{submissionDeadlineWas}</s> {submissionDeadlineLabel}</strong></div>
      <div className="cd-units">
        {[['Days', left.days], ['Hours', left.hours], ['Minutes', left.minutes], ['Seconds', left.seconds]].map(([unit, value]) => (
          <div className="cd-unit" key={unit}>
            <div className="n">{value}</div>
            <div className="u">{unit}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Organizers() {
  return (
    <section id="organizers" className="alt">
      <div className="container">
        <h2>Organizing Committee</h2>
        <div className="people-grid organizers-grid">
          {organizers.map((organizer) => <PersonCard key={organizer.id} person={organizer} variant="organizer" />)}
        </div>
        <div className="adv">
          <h3>Advisory Board</h3>
          <p className="adv-note">We thank the faculty and senior researchers who advise and support this workshop.</p>
          <PeopleList people={advisors} linked />
        </div>
        <div className="adv">
          <h3>Competition Organizing Team</h3>
          <p className="adv-note">We thank our team members who help us run the competition.</p>
          {competitionTeam.length ? <PeopleList people={competitionTeam} linked /> : <p>To be announced</p>}
        </div>
        <div className="adv" id="pc-reviewers">
          <h3>Program Committee &amp; Reviewers</h3>
          <p className="adv-note">We thank our program committee members and reviewers from many different communities.</p>
          <CommitteeList />
        </div>
      </div>
    </section>
  );
}

function WorkshopSponsorLogos() {
  return (
    <>
      <a className="sponsor-card sponsor-card--plain" href="https://deepmind.google/" target="_blank" rel="noopener noreferrer">
        <img className="sponsor-logo--wordmark" src={deepmindLogo} alt="Google DeepMind" />
      </a>
      <a className="sponsor-card sponsor-card--plain" href="https://www.abaka.ai/" target="_blank" rel="noopener noreferrer">
        <img className="sponsor-logo--large" src={abakaLogo} alt="Abaka AI" />
      </a>
      <a className="sponsor-card sponsor-card--plain" href="https://contralabs.com/creative-human-data" target="_blank" rel="noopener noreferrer">
        <img className="sponsor-logo--wordmark" src={contraLabsLogo} alt="Contra Labs" />
      </a>
    </>
  );
}

function CompetitionSponsorLogos() {
  return (
    <>
      <a className="sponsor-card sponsor-card--plain" href="https://www.google.com/" target="_blank" rel="noopener noreferrer">
        <img className="sponsor-logo--xlarge" src={googleLogo} alt="Google" />
      </a>
      <a className="sponsor-card sponsor-card--plain" href="https://www.salesforce.com/" target="_blank" rel="noopener noreferrer">
        <img className="sponsor-logo--xlarge" src={salesforceLogo} alt="Salesforce" />
      </a>
      <a className="sponsor-card sponsor-card--plain" href="https://www.nec.com/" target="_blank" rel="noopener noreferrer">
        <img className="sponsor-logo--wordmark" src={necLogo} alt="NEC" />
      </a>
    </>
  );
}

function SponsorStrip() {
  return (
    <aside id="sponsors" className="sponsor-strip" aria-label="Workshop and competition sponsors">
      <div className="container">
        <div className="sponsor-strip-workshop">
          <p className="sponsor-strip-label">Supported by</p>
          <div className="sponsor-grid">
            <WorkshopSponsorLogos />
          </div>
        </div>
        <div className="sponsor-strip-competition">
          <p className="sponsor-strip-label">Competition Sponsors</p>
          <div className="sponsor-grid">
            <CompetitionSponsorLogos />
          </div>
        </div>
      </div>
    </aside>
  );
}

function FaqItem({ question, children }) {
  return (
    <details className="faq-item">
      <summary>{question}</summary>
      {children}
    </details>
  );
}

function Faq() {
  return (
    <section id="faq" className="alt">
      <div className="container">
        <h2>Questions and Answers</h2>
        <p className="lead">Answers to what we are asked most often. If yours is not here, email us at <a href="mailto:iab-workshop@googlegroups.com">iab-workshop@googlegroups.com</a>.</p>
        <div className="faq-list">
          <FaqItem question="Can I submit a paper to two workshops?">
            <p>Yes. Concurrent submission to another NeurIPS workshop is allowed. If the paper is accepted at both, please present it at one and let us know early, so the other slot can go to another author.</p>
          </FaqItem>
          <FaqItem question="How long can my paper be?">
            <p>Long papers run up to 9 pages and short papers up to 4 pages, both excluding references, with an unlimited appendix. Use NeurIPS-style formatting. Declaration of LLM Usage does not count toward the page limit.</p>
          </FaqItem>
          <FaqItem question="My paper was reviewed at NeurIPS 2026. Can I still submit it?">
            <p>Yes. The deadline for this route is September 25, 2026, just after NeurIPS decisions.</p>
          </FaqItem>
          <FaqItem question="Is review double-blind?">
            <p>Yes. Reviewing is double-blind on <a href={openReviewUrl} target="_blank" rel="noopener noreferrer">OpenReview</a>, so please anonymize your submission. Submission with NeurIPS reviews is not anonymized.</p>
          </FaqItem>
          <FaqItem question="Can I submit work that is under review somewhere else?">
            <p>Yes. Because the workshop is non-archival, submitting here does not block a submission elsewhere. Do check the other venue's own policy on concurrent submissions.</p>
          </FaqItem>
          <FaqItem question="Where do competition papers go?">
            <p>To the separate <a href={competitionOpenReviewUrl} target="_blank" rel="noopener noreferrer">Competition Paper Track on OpenReview</a>, with an “Agent Behavior Analysis” section. Those papers are eligible for the Best Competition Paper Award. See the <a href={competitionCfpUrl} target="_blank" rel="noopener noreferrer">competition call for papers</a> for details.</p>
          </FaqItem>
          <FaqItem question="NeurIPS tickets are sold out. How do I register for the IAB workshop at NeurIPS?">
            <p id="faq-registration">Regular tickets for NeurIPS 2026 have sold out. However, one registration spot is reserved for each accepted workshop paper. The spot goes to whichever author on the paper registers first. Reserved spots will open once the accepted papers are officially entered into the NeurIPS system. We are working on this now, and it may take several days.</p>
          </FaqItem>
          <FaqItem question="What if I cannot attend the workshop in person?">
            <p>Our aim is simply to bring the community together to share recent work. If no one can make it you should still try to ask someone you know going in person to put up your poster. So that others may contact you if they are interested in your work. There is no publication fee for the workshop.</p>
          </FaqItem>
          <FaqItem question="Can I help review?">
            <p>Yes, and we would be glad to have you. <a href={reviewerSignupUrl} target="_blank" rel="noopener noreferrer">Sign up here</a>.</p>
          </FaqItem>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <About />
        <SponsorStrip />
        <News />
        <CallForPapers />
        <Speakers />
        <Schedule />
        <Organizers />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
