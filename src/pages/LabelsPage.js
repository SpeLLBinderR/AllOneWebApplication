import { useState } from 'react';
import AddLabelModal from '../components/AddLabelModal';
import './LabelPage.css';

function toggleExpand(set, id, setter) {
  const next = new Set(set);
  next.has(id) ? next.delete(id) : next.add(id);
  setter(next);
}

export default function LabelsPage({ labels, addLabel, onNavigate }) {
  const [search, setSearch] = useState('');
  const [type, setType] = useState('All Types');
  const [expanded, setExpanded] = useState(new Set());
  const [showAddLabel, setShowAddLabel] = useState(false);

  const rows = labels.filter(
    (l) =>
      (type === 'All Types' || l.type === type) &&
      l.name.toLowerCase().includes(search.toLowerCase())
  );

  const maxNum = labels.reduce((max, l) => {
    const n = parseInt((l.labelId || '').replace('LBL-', ''), 10);
    return Number.isFinite(n) && n > max ? n : max;
  }, 0);
  const nextId = `LBL-${String(maxNum + 1).padStart(3, '0')}`;

  return (
    <div className="workspace">
      <section className="card content-card">
        <div className="content-head">
          <h2>Labels</h2>
        </div>
        <p className="brands-sub">
          Create and organize labels used across games and images.
          Expand a label row to see its ID and definition.
        </p>

        <div className="toolbar">
          <div className="toolbar-search">
            <span>🔍</span>
            <input
              placeholder="Search by name"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <select value={type} onChange={(e) => setType(e.target.value)}>
            {['All Types', 'Images', 'Games'].map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>

        <div className="bulk-bar">
          <span className="bulk-count">{labels.length} labels total</span>
          <span className="bulk-divider" />
          <button className="bulk-btn green" onClick={() => setShowAddLabel(true)}>
            ＋ Add new label
          </button>
        </div>

        <div className="table">
          <div className="table-head">
            <span className="grow">LABEL NAME</span>
            <span>TYPE</span><span>USED</span><span />
          </div>

          {rows.map((l) => (
            <div key={l.id} className="table-block">
              <div
                className="table-row"
                onClick={() => toggleExpand(expanded, l.id, setExpanded)}
                style={{ cursor: 'pointer' }}
              >
                <span className="grow">
                  <span className="tag-chip">{l.name}</span>
                  <span className="chev">⌄</span>
                </span>
                <span>{l.type}</span>
                <span className="cell-mid">{l.used}</span>
                <span className="cell-mid">⋯</span>
              </div>

              {expanded.has(l.id) && (
                <div className="sub-panel label-info-panel">
                  <div className="label-info-row">
                    <span className="label-info-key">Label ID</span>
                    <span className="label-info-value">{l.labelId || '—'}</span>
                  </div>
                  <div className="label-info-row">
                    <span className="label-info-key">Definition</span>
                    <span className="label-info-value">{l.description || 'No description yet.'}</span>
                  </div>
                </div>
              )}
            </div>
          ))}

          {rows.length === 0 && (
            <div className="table-row empty-row">No labels match your filters</div>
          )}
        </div>
      </section>

      <aside className="right-col">
        <section className="card">
          <h2 className="card-title">A little tip?</h2>
          <div className="tip">
            <span className="tip-check">✅</span>
            <p>Labels group your content. Add one here or from the Content hub — both pages share the same list, and every new label appears in the Activity log.</p>
          </div>
        </section>
      </aside>

      {showAddLabel && (
        <AddLabelModal
          nextId={nextId}
          onClose={() => setShowAddLabel(false)}
          onConfirm={(data) => {
            addLabel(data);
            setShowAddLabel(false);
          }}
        />
      )}
    </div>
  );
}
