import { useState } from 'react';
import './ConfirmChangesModal.css';

export default function AddLabelModal({ nextId, onClose, onConfirm }) {
  const [name, setName] = useState('');
  const [type, setType] = useState('Games');
  const [description, setDescription] = useState('');

  const handleSubmit = () => {
    if (!name.trim()) return;
    onConfirm({ name: name.trim(), type, description: description.trim() });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h3>Add new label</h3>
        <p className="modal-sub">
          A new label <b>{nextId}</b> will be added to the workspace. You will be able
          to apply it to games and images afterwards.
        </p>

        <div className="modal-field">
          <label>Label name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Hot right now"
            autoFocus
          />
        </div>

        <div className="modal-field">
          <label>Type</label>
          <select value={type} onChange={(e) => setType(e.target.value)}>
            <option>Games</option>
            <option>Images</option>
          </select>
        </div>

        <div className="modal-field">
          <label>Definition</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="What does this label mean? This text will be shown when a user expands the label row."
            rows={4}
          />
        </div>

        <div className="modal-actions">
          <button className="modal-btn ghost" onClick={onClose}>Cancel</button>
          <button
            className="modal-btn primary"
            onClick={handleSubmit}
            disabled={!name.trim()}
          >
            Add label
          </button>
        </div>
      </div>
    </div>
  );
}
