import '../schedule-handout.css';

export default function SchedulePrintHeader({ date, venue }) {
  return (
    <header className="schedule-print-header">
      <div className="print-edition">
        <span>NeurIPS 2026 · Workshop schedule</span>
        <time dateTime="2026-12-12">{date}</time>
      </div>
      <h2>Interpreting <em>Agent Behavior</em></h2>
      <p>{venue} · Sydney time (AEDT)</p>
    </header>
  );
}
