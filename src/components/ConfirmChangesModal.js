import './ConfirmChangesModal.css';

export default function ConfirmChangesModal({ pendingCount, onClose, onConfirm }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h3>Apply changes?</h3>
        <p className="modal-sub">
          {pendingCount} brand order change{pendingCount > 1 ? 's' : ''} will be saved
          and written to the activity log.
        </p>

        <div className="modal-actions">
          <button className="modal-btn ghost" onClick={onClose}>Cancel</button>
          <button className="modal-btn primary" onClick={onConfirm}>Confirm changes</button>
        </div>
      </div>
    </div>
  );
}
