import { useState } from 'react';
import './ConfirmChangesModal.css';

const PROVIDERS = ['Pragmatic Play', 'Evolution', 'Nova Games'];
const STATUSES = ['Active', 'Mixed', 'Draft'];

export default function AddGameModal({ onClose, onConfirm }) {
  const [name, setName] = useState('');
  const [provider, setProvider] = useState(PROVIDERS[0]);
  const [status, setStatus] = useState('Active');

  const handleSubmit = () => {
    if (!name.trim()) return;
    onConfirm({ name: name.trim(), provider, status });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h3>Add new game</h3>
        <p className="modal-sub">The game will appear at the end of the games list.</p>

        <div className="modal-field">
          <label>Game name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Starlight Princess"
            autoFocus
          />
        </div>

        <div className="modal-field">
          <label>Provider</label>
          <select value={provider} onChange={(e) => setProvider(e.target.value)}>
            {PROVIDERS.map((p) => <option key={p}>{p}</option>)}
          </select>
        </div>

        <div className="modal-field">
          <label>Status</label>
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            {STATUSES.map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>

        <div className="modal-actions">
          <button className="modal-btn ghost" onClick={onClose}>Cancel</button>
          <button className="modal-btn primary" onClick={handleSubmit} disabled={!name.trim()}>
            Add game
          </button>
        </div>
      </div>
    </div>
  );
}
