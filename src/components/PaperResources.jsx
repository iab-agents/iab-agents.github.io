import openReviewIcon from '../../img/openreview-mark.png';
import resourceIcons from '../../img/paper-resources.svg?no-inline';

export default function PaperResources({ title, links }) {
  if (!links.length) return null;
  return (
    <div className="paper-resources">
      {links.map(([kind, label, href]) => (
        <a key={kind} href={href} target="_blank" rel="noopener noreferrer"
          title={label} aria-label={`${label} for ${title}`}>
          {kind === 'openreview' ? (
            <img src={openReviewIcon} width="26" height="26" alt="" />
          ) : (
            <svg className={`paper-icon-${kind}`} width="18" height="18" viewBox="0 0 24 24"
              aria-hidden="true" focusable="false">
              <use href={`${resourceIcons}#${kind}`} />
            </svg>
          )}
        </a>
      ))}
    </div>
  );
}
