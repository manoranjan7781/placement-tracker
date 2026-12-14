import { useEffect, useState } from 'react';
import { api } from './api.js';
import { STATUSES } from './constants.js';
import ApplicationForm from './components/ApplicationForm.jsx';
import ApplicationList from './components/ApplicationList.jsx';

export default function App() {
  const [items, setItems] = useState([]);
  const [editing, setEditing] = useState(null);
  const [status, setStatus] = useState('');
  const [search, setSearch] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const load = () => api.list().then(setItems);

  useEffect(() => {
    load().catch((e) => setError(e.message)).finally(() => setLoading(false));
  }, []);

  // Run a change, reload the list and report success to the caller
  async function run(action) {
    try {
      setError('');
      await action();
      await load();
      return true;
    } catch (e) {
      setError(e.message);
      return false;
    }
  }

  async function save(data) {
    const ok = await run(() => (editing ? api.update(editing._id, data) : api.create(data)));
    if (ok) setEditing(null);
    return ok;
  }

  const visible = items.filter(
    (a) => (!status || a.status === status) && a.company.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <main>
      <h1>Placement Tracker</h1>
      <p>Keep every application, deadline and result in one place.</p>

      <nav aria-label="Filter by status">
        {['', ...STATUSES].map((s) => (
          <button key={s} aria-pressed={status === s} onClick={() => setStatus(s)}>
            <strong>{items.filter((a) => !s || a.status === s).length}</strong> {s || 'All'}
          </button>
        ))}
      </nav>

      {error && <p role="alert">{error}</p>}
      <ApplicationForm key={editing?._id ?? 'new'} initial={editing} onSave={save} onCancel={() => setEditing(null)} />
      <input type="search" placeholder="Search by company" aria-label="Search by company" value={search} onChange={(e) => setSearch(e.target.value)} />

      {loading ? <p>Loading applications…</p> : (
        <ApplicationList
          items={visible}
          onEdit={setEditing}
          onStatus={(id, s) => run(() => api.update(id, { status: s }))}
          onDelete={(id) => run(() => api.remove(id))}
        />
      )}
    </main>
  );
}
