import { useState } from 'react';
import './ConfirmChangesModal.css';

const MARKETS = [
  'United Kingdom', 'Sweden', 'Finland', 'Germany',
  'Canada', 'New Zealand', 'Ireland', 'Denmark',
];

export default function AddBrandModal({ gameNames, onClose, onConfirm }) {
  const [name, setName] = useState('');
  const [market, setMarket] = useState(MARKETS[0]);
  const [status, setStatus] = useState('Active');

  const handleSubmit = () => {
    if (!name.trim()) return;
    onConfirm({ name: name.trim(), market, status });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h3>Add new brand</h3>
        <p className="modal-sub">
          The brand will be added to {gameNames.length} selected game{gameNames.length > 1 ? 's' : ''}:
          {' '}{gameNames.join(', ')}
        </p>

        <div className="modal-field">
          <label>Brand name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Aurora Casino"
            autoFocus
          />
        </div>

        <div className="modal-field">
          <label>Market</label>
          <select value={market} onChange={(e) => setMarket(e.target.value)}>
            {MARKETS.map((m) => <option key={m}>{m}</option>)}
          </select>
        </div>

        <div className="modal-field">
          <label>Status</label>
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option>Active</option>
            <option>Inactive</option>
          </select>
        </div>

        <div className="modal-actions">
          <button className="modal-btn ghost" onClick={onClose}>Cancel</button>
          <button
            className="modal-btn primary"
            onClick={handleSubmit}
            disabled={!name.trim()}
          >
            Add brand
          </button>
        </div>
      </div>
    </div>
  );
}
