import { useState } from 'react';
import { STATUSES } from '../constants.js';

const EMPTY = { company: '', role: '', status: 'Applied', deadline: '', link: '', notes: '' };

export default function ApplicationForm({ initial, onSave, onCancel }) {
  const [form, setForm] = useState(
    initial ? { ...EMPTY, ...initial, deadline: initial.deadline?.slice(0, 10) ?? '' } : EMPTY,
  );
  const [saving, setSaving] = useState(false);
  const [validationError, setValidationError] = useState('');

  const field = (name) => ({
    name,
    value: form[name],
    onChange: (e) => {
      setForm({ ...form, [name]: e.target.value });

      if (name === 'company' || name === 'role') {
        setValidationError('');
      }
    },
  });

  async function submit(e) {
    e.preventDefault();

    const company = form.company.trim();
    const role = form.role.trim();

    if (!company || !role) {
      setValidationError(
        'Company name and job role cannot be empty or contain only spaces.',
      );
      return;
    }

    setValidationError('');
    setSaving(true);

    const ok = await onSave({
      ...form,
      company,
      role,
      deadline: form.deadline || null,
    });

    setSaving(false);

    if (ok && !initial) setForm(EMPTY);
  }

  return (
    <form onSubmit={submit}>
      {validationError && <p role="alert">{validationError}</p>}

      <label>Company<input {...field('company')} required maxLength={80} /></label>
      <label>Role<input {...field('role')} required maxLength={80} /></label>
      <label>Status<select {...field('status')}>{STATUSES.map((s) => <option key={s}>{s}</option>)}</select></label>
      <label>Deadline<input type="date" {...field('deadline')} /></label>
      <label>Job link<input type="url" {...field('link')} placeholder="https://" /></label>
      <label>Notes<input {...field('notes')} maxLength={500} /></label>

      <div>
        <button disabled={saving}>{initial ? 'Save changes' : 'Add application'}</button>
        {initial && <button type="button" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
}
