import Avatar from './Avatar';
import { AVATAR_TYPE, peopleRepository } from '../data/peopleRepository';
import david from '../../img/schedule/david-guzman-piedrahita.jpg';
import eilam from '../../img/schedule/eilam-shapira.jpg';
import gajus from '../../img/schedule/gajus-kuizinas.jpg';
import gloria from '../../img/schedule/gloria-bryant.jpg';
import jessica from '../../img/schedule/jessica-tang.jpg';
import kyungyoon from '../../img/schedule/kyungyoon-jung.jpg';
import lakshya from '../../img/schedule/lakshya-narula.jpg';
import wenhao from '../../img/schedule/wenhao-lu.jpg';

const initials = { type: AVATAR_TYPE.INITIALS };
const profiles = new Map(peopleRepository.map(person => [person.scheduleName ?? person.name, person]));

const scheduleGuests = [
  ['David Guzman Piedrahita', 'https://davidguzmanp.github.io/', david],
  ['Eilam Shapira', 'https://eilamshapira.com/', eilam],
  ['Gajus Kuizinas', 'https://gajus.com/', gajus],
  ['Gloria F. Bryant', 'https://github.com/glo26', gloria],
  ['Jessica Tang', 'https://jessicaxtang.github.io/', jessica],
  ['Kyungyoon Jung', null, kyungyoon],
  ['Lakshya Narula', 'https://lakshyanarula.netlify.app/', lakshya],
  ['Sherry Moore', 'https://scholar.google.com/citations?user=nb8wjsoAAAAJ&hl=en'],
  ['Wenhao Lu', 'https://lukaswill.github.io/', wenhao],
];

for (const [name, url, photo] of scheduleGuests) {
  profiles.set(name, { url, avatar: photo ? { type: AVATAR_TYPE.LOCAL, src: photo } : initials });
}

export default function SchedulePerson({ name, url }) {
  const profile = profiles.get(name);
  const href = url ?? profile?.url;
  const Tag = href ? 'a' : 'span';
  const linkProps = href ? { href, target: '_blank', rel: 'noopener noreferrer' } : {};
  return (
    <Tag className="schedule-person" {...linkProps}>
      <Avatar name={name} avatar={profile?.avatar ?? initials} decorative />
      <span>{name}{profile?.tentative && ' (tentative)'}</span>
    </Tag>
  );
}
