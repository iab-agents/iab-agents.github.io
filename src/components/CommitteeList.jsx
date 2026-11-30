import { pcAndReviewers } from '../data/siteData';

export default function CommitteeList() {
  return (
    <ul className="name-list">
      {pcAndReviewers.map(([name, affiliation]) => (
        <li key={name}>
          <span className="member-name">{name}</span>
          {affiliation && <span className="member-affiliation">{affiliation}</span>}
        </li>
      ))}
    </ul>
  );
}
