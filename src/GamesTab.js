import { useState } from 'react';
import BrandRowsPanel from '../components/BrandRowsPanel';
import ConfirmChangesModal from '../components/ConfirmChangesModal';

function StatusChip({ status }) {
  const cls = {
    Active: 'chip active',
    Mixed: 'chip mixed',
    Draft: 'chip draft',
    Inactive: 'chip inactive',
  }[status] || 'chip';
  return <span className={cls}><span className="chip-dot" /> {status}</span>;
}

function toggleExpand(set, id, setter) {
  const next = new Set(set);
  next.has(id) ? next.delete(id) : next.add(id);
  setter(next);
}

export default function GamesTab({
  games,
  brandRowsByGame,
  onReorder,
  onAddBrand,
  onAddGame,
  onToggleStatus,
  pendingCount,
  onApply,
}) {
  const [expanded, setExpanded] = useState(new Set(['g1']));
  const [selected, setSelected] = useState(new Set());
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All statuses');
  const [provider, setProvider] = useState('All providers');
  const [showModal, setShowModal] = useState(false);

  const rows = games.filter(
    (g) =>
      (status === 'All statuses' || g.status === status) &&
      (provider === 'All providers' || g.provider === provider) &&
      (g.name.toLowerCase().includes(search.toLowerCase()) ||
        g.provider.toLowerCase().includes(search.toLowerCase()))
  );

  const toggleSelect = (id) => {
    const next = new Set(selected);
    next.has(id) ? next.delete(id) : next.add(id);
    setSelected(next);
  };

  const toggleSelectAll = () => {
    const allSelected = rows.length > 0 && rows.every((g) => selected.has(g.id));
    setSelected(allSelected ? new Set() : new Set(rows.map((g) => g.id)));
  };

  const selectedGames = [...selected]
    .map((id) => games.find((g) => g.id === id))
    .filter(Boolean);

  const allDraft = selectedGames.length > 0 && selectedGames.every((g) => g.status === 'Draft');

  const handleBulkToggle = () => {
    selectedGames.forEach((g) => onToggleStatus(g.id));
    setSelected(new Set());
  };

  return (
    <>
      <div className="content-filters">
        <div className="search-box">
          <span>🔍</span>
          <input
            placeholder="Search by game or provider"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select value={provider} onChange={(e) => setProvider(e.target.value)}>
          {['All providers', 'Pragmatic Play', 'Evolution'].map((p) => (
            <option key={p}>{p}</option>
          ))}
        </select>
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          {['All statuses', 'Active', 'Mixed', 'Draft'].map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
        <button className="filters-btn">☰ More filters</button>
      </div>

      <div className="bulk-bar">
        <span className="bulk-count">
          {selected.size > 0
            ? `${selected.size} selected`
            : pendingCount > 0
            ? `${pendingCount} change${pendingCount > 1 ? 's' : ''}`
            : '0 changes'}
        </span>
        <span className="bulk-divider" />
        <button className="bulk-btn" onClick={onAddBrand}>＋ Add new brand</button>
        <button className="bulk-btn" onClick={onAddGame}>＋ Add new game</button>
        {selected.size > 0 && (
          <button className="bulk-btn" onClick={handleBulkToggle}>
            {allDraft ? '▶ Activate selected' : '⏸ Deactivate selected'} ({selected.size})
          </button>
        )}
        <button
          className="bulk-apply"
          disabled={pendingCount === 0}
          onClick={() => setShowModal(true)}
        >
          APPLY CHANGES
        </button>
      </div>

      <div className="table">
        <div className="table-head">
          <span className="col-check">
            <input
              type="checkbox"
              checked={rows.length > 0 && rows.every((g) => selected.has(g.id))}
              onChange={toggleSelectAll}
            />
          </span>
          <span className="grow">GAME</span>
          <span>STATUS</span>
          <span>BRANDS</span>
          <span>MAIN LABEL</span>
          <span>MAIN ORDER</span>
          <span />
        </div>

        {rows.map((g) => {
          const gameRows = brandRowsByGame[g.id] || [];
          const activeCount = gameRows.filter((r) => r.status === 'Active').length;

          return (
            <div key={g.id} className="table-block">
              <div
                className="table-row"
                onClick={() => gameRows.length > 0 && toggleExpand(expanded, g.id, setExpanded)}
                style={selected.has(g.id) ? { background: '#f4f9f4' } : undefined}
              >
                <span className="col-check">
                  <input
                    type="checkbox"
                    checked={selected.has(g.id)}
                    onChange={() => toggleSelect(g.id)}
                    onClick={(e) => e.stopPropagation()}
                  />
                </span>

                <span className="cell-game grow">
                  <span className="game-icon">{g.icon}</span>
                  <span>
                    <b>{g.name}</b>
                    <small>{g.provider}</small>
                  </span>
                </span>

                <span className="cell-mid">
                  <StatusChip status={g.status} />
                </span>

                <span className="cell-mid">{activeCount} / {gameRows.length} ⌄</span>
                <span className="cell-mid"><span className="tag-chip soft">{g.mainLabel}</span></span>
                <span className="cell-mid">{g.mainOrder}</span>
                <span className="cell-mid">⋯</span>
              </div>

              {expanded.has(g.id) && gameRows.length > 0 && (
                <BrandRowsPanel
                  rows={gameRows}
                  onReorder={(from, to, brandName) => onReorder(g.id, from, to, brandName)}
                />
              )}
            </div>
          );
        })}

        {rows.length === 0 && (
          <div className="table-row empty-row">No games match your filters</div>
        )}
      </div>

      {showModal && (
        <ConfirmChangesModal
          pendingCount={pendingCount}
          onClose={() => setShowModal(false)}
          onConfirm={() => {
            onApply();
            setShowModal(false);
          }}
        />
      )}
    </>
  );
}
