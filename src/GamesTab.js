import { useState } from 'react';
import BrandRowsPanel from '../components/BrandRowsPanel';
import ConfirmChangesModal from '../components/ConfirmChangesModal';

export default function GamesTab({ brandRowsByGame, onReorder, pendingCount, onApplyChanges }) {
  const [expanded, setExpanded] = useState(new Set(['g1', 'g2']));
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All statuses');
  const [provider, setProvider] = useState('All providers');
  const [showModal, setShowModal] = useState(false);

  

  return (
    <>
      <div className="bulk-bar">
        <span className="bulk-count">{pendingCount > 0 ? `${pendingCount} change${pendingCount > 1 ? 's' : ''}` : '0 changes'}</span>
        <span className="bulk-divider" />
        <button className="bulk-btn">Activate ⌄</button>
        <button className="bulk-btn">🏷 Edit</button>
        <button
          className="bulk-apply"
          disabled={pendingCount === 0}
          onClick={() => setShowModal(true)}
        >
          APPLY CHANGES
        </button>
      </div>

      <div className="table">
      
        {rows.map((g) => (
          <div key={g.id} className="table-block">
            <div className="table-row" onClick={() => g.id in brandRowsByGame && toggleExpand(expanded, g.id, setExpanded)}>

            </div>

            {expanded.has(g.id) && brandRowsByGame[g.id] && (
              <BrandRowsPanel
                rows={brandRowsByGame[g.id]}
                onReorder={(from, to, brandName) => onReorder(g.id, from, to, brandName)}
              />
            )}
          </div>
        ))}
      </div>

      {showModal && (
        <ConfirmChangesModal
          pendingCount={pendingCount}
          onClose={() => setShowModal(false)}
          onConfirm={() => {
            onApplyChanges();
            setShowModal(false);
          }}
        />
      )}
    </>
  );
}
