import { STATUSES } from '../constants.js';

export default function ApplicationList({ items, onEdit, onStatus, onDelete }) {
  if (!items.length) return <p>No applications to show. Add one above or change the filter.</p>;

  return (
    <ul>
      {items.map((a) => (
        <li key={a._id} data-status={a.status}>
          <div>
            <h2>{a.company}</h2>
            <p>{a.role}{a.deadline && `, due ${new Date(a.deadline).toLocaleDateString('en-IN', { timeZone: 'UTC' })}`}</p>
            {a.notes && <p>{a.notes}</p>}
            {a.link && <a href={a.link} target="_blank" rel="noreferrer">Open job post</a>}
          </div>
          <div>
            <select aria-label={`Status for ${a.company}`} value={a.status} onChange={(e) => onStatus(a._id, e.target.value)}>
              {STATUSES.map((s) => <option key={s}>{s}</option>)}
            </select>
            <button onClick={() => onEdit(a)}>Edit</button>
            <button onClick={() => window.confirm(`Delete ${a.company}?`) && onDelete(a._id)}>Delete</button>
          </div>
        </li>
      ))}
    </ul>
  );
}
