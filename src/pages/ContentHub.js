import { useState } from 'react';
import BrandRowsPanel from '../components/BrandRowsPanel';
import ConfirmChangesModal from '../components/ConfirmChangesModal';
import AddBrandModal from '../components/AddBrandModal';
import AddGameModal from '../components/AddGameModal';
import RPanel from '../components/RPanel';
import AddLabelModal from '../components/AddLabelModal';

import './ContentHub.css';

/* ---------- данные ---------- */

const INITIAL_GAMES = [
  { id: 'g1', name: 'Gates of Olympus', provider: 'Pragmatic Play', icon: '👑', status: 'Active', label: 'Popular', order: '01' },
  { id: 'g2', name: 'Sweet Bonanza', provider: 'Pragmatic Play', icon: '💎', status: 'Mixed', label: 'Featured', order: '02' },
  { id: 'g3', name: 'Lightning Roulette', provider: 'Evolution', icon: '⚡', status: 'Active', label: 'Promo', order: '03' },
  { id: 'g4', name: 'Blackjack VIP', provider: 'Evolution', icon: '🃏', status: 'Draft', label: 'New', order: '00' },
  { id: 'g5', name: 'Big Bass Bonanza', provider: 'Pragmatic Play', icon: '🎣', status: 'Mixed', label: 'Popular', order: '04' },
];

const INITIAL_BRAND_ROWS = {
  g1: [
    { brand: 'Atlas Games', market: 'United Kingdom', status: 'Active', label: 'Featured' },
    { brand: "Luna's Luck", market: 'Sweden', status: 'Active', label: 'Popular' },
    { brand: 'Nova Games', market: 'Finland', status: 'Active', label: 'Featured' },
    { brand: 'Verde Casino', market: 'Germany', status: 'Active', label: 'New' },
    { brand: "Thunder God's Choice", market: 'Canada', status: 'Active', label: 'Promo' },
    { brand: 'Orbit Casino', market: 'New Zealand', status: 'Active', label: 'Popular' },
    { brand: 'Coral Games', market: 'Ireland', status: 'Inactive', label: '—' },
    { brand: 'Summit Cards and Chips', market: 'Denmark', status: 'Inactive', label: '—' },
  ],
  g2: [
    { brand: 'Atlas Games', market: 'United Kingdom', status: 'Active', label: 'Popular' },
    { brand: 'Nova Games', market: 'Finland', status: 'Active', label: 'Featured' },
    { brand: 'Orbit Casino', market: 'New Zealand', status: 'Inactive', label: '—' },
  ],
  g3: [
    { brand: 'Atlas Games', market: 'United Kingdom', status: 'Active', label: 'Promo' },
    { brand: 'Nova Games', market: 'Finland', status: 'Active', label: 'Featured' },
    { brand: 'Verde Casino', market: 'Germany', status: 'Active', label: 'Popular' },
  ],
  g4: [],
  g5: [
    { brand: 'Atlas Games', market: 'United Kingdom', status: 'Active', label: 'Popular' },
    { brand: 'Orbit Casino', market: 'New Zealand', status: 'Inactive', label: '—' },
    { brand: 'Coral Games', market: 'Ireland', status: 'Inactive', label: '—' },
  ],
};

const IMAGES = [
  { id: 'i1', name: 'StarBlack.img', preview: '✦', previewBg: '#111', type: 'Background', isPrivate: 'N' },
  { id: 'i2', name: 'BlurBlackCross.img', preview: '✳', previewBg: '#777', type: 'Icon', isPrivate: 'Y' },
  { id: 'i3', name: 'BlueY.img', preview: 'ⱴ', previewBg: '#5b7fd4', type: 'Title card', isPrivate: 'N' },
  { id: 'i4', name: 'YellowHue.png', preview: '', previewBg: '#f6efd2', type: 'Background', isPrivate: 'N' },
  { id: 'i5', name: 'BlackRombus.png', preview: '◆', previewBg: '#111', type: 'Logo', isPrivate: 'Y' },
];


const TIPS = {
  games: 'Try selecting multiple games at once and dragging them. That will affect all of them!',
  images: 'Do not know how to add new image? Click on "+ Add new image" at the left from "Apply Changes" button.',
  labels: 'In case you do not know what a label does, find it in the list, click on it and look for the description!',
};




/* ---------- главный компонент ---------- */

export default function ContentHub({ onNavigate, addActivity, addBrand, activities, labels, addLabel }) {
  const [tab, setTab] = useState('games');

  const [games, setGames] = useState(() => {
    const saved = localStorage.getItem('allone-games');
    return saved ? JSON.parse(saved) : INITIAL_GAMES;
  });

  const [brandRowsByGame, setBrandRowsByGame] = useState(() => {
    const saved = localStorage.getItem('allone-brand-rows');
    return saved ? { ...INITIAL_BRAND_ROWS, ...JSON.parse(saved) } : INITIAL_BRAND_ROWS;
  });

  const [pendingChanges, setPendingChanges] = useState([]);
  const [showModal, setShowModal] = useState(false);


  const gameName = (id) => games.find((g) => g.id === id)?.name || id;

  const stageReorder = (gameId, from, to, brandName) => {
    setBrandRowsByGame((prev) => {
      const rows = [...prev[gameId]];
      const [moved] = rows.splice(from, 1);
      rows.splice(to, 0, moved);
      return { ...prev, [gameId]: rows };
    });
    setPendingChanges((prev) => [...prev, { gameId, brandName, from, to }]);
  };

  const applyChanges = () => {
    localStorage.setItem('allone-brand-rows', JSON.stringify(brandRowsByGame));

    const events = pendingChanges.map((c, i) => ({
      id: `order-${Date.now()}-${i}`,
      icon: '⇅',
      action: `Changed brand order for ${gameName(c.gameId)}`,
      target: `Games · ${c.brandName}`,
      person: 'You',
      timestamp: Date.now(), 
      today: true,
    }));

    addActivity(events);
    setPendingChanges([]);
    setShowModal(false);
  };

  const handleAddBrand = (data, gameIds) => {
    addBrand({ name: data.name, market: data.market });

    setBrandRowsByGame((prev) => {
      const next = { ...prev };
      gameIds.forEach((id) => {
        const rows = next[id] || [];
        if (!rows.some((r) => r.brand === data.name)) {
          next[id] = [...rows, { brand: data.name, market: data.market, status: data.status, label: '—' }];
        }
      });
      localStorage.setItem('allone-brand-rows', JSON.stringify(next));
      return next;
    });

    const events = gameIds.map((id, i) => ({
      id: `brand-${Date.now()}-${i}`,
      icon: '🏦',
      action: `Added brand ${data.name}`,
      target: `Games · ${gameName(id)}`,
      person: 'You',
      timestamp: Date.now(),   
      today: true,
    }));
    addActivity(events);
  };

  const handleAddGame = (data) => {
    const newGame = {
      id: `g-${Date.now()}`,
      name: data.name,
      provider: data.provider,
      icon: '🎮',
      status: data.status,
      label: '—',
      order: String(games.length + 1).padStart(2, '0'),
    };
    const next = [...games, newGame];
    setGames(next);
    localStorage.setItem('allone-games', JSON.stringify(next));
    setBrandRowsByGame((prev) => ({ ...prev, [newGame.id]: [] }));

    addActivity([{
      id: `game-${Date.now()}`,
      icon: '🎮',
      action: `Added game ${data.name}`,
      target: `Games · ${data.provider}`,
      person: 'You',
      timestamp: Date.now(),
      today: true,
    }]);
  };


const toggleGameStatus = (gameIds) => {
  const ids = Array.isArray(gameIds) ? gameIds : [gameIds];
  if (ids.length === 0) return;

  const nextGames = games.map((g) => {
    if (!ids.includes(g.id)) return g;
    if (g.status !== 'Draft') {
      const rows = brandRowsByGame[g.id] || [];
      return {
        ...g,
        status: 'Draft',
        deactivatedBrands: rows.filter((r) => r.status === 'Active').map((r) => r.brand),
      };
    }
    return { ...g, status: 'Active', deactivatedBrands: [] };
  });

  const turningOffMap = {};
  games.forEach((g) => {
    if (ids.includes(g.id)) turningOffMap[g.id] = g.status !== 'Draft';
  });

  const nextRows = { ...brandRowsByGame };
  ids.forEach((id) => {
    const rows = nextRows[id] || [];
    const game = games.find((g) => g.id === id);
    if (turningOffMap[id]) {
      nextRows[id] = rows.map((r) => ({ ...r, status: 'Inactive' }));
    } else {
      const deact = game?.deactivatedBrands || [];
      if (deact.length > 0) {
        nextRows[id] = rows.map((r) =>
          deact.includes(r.brand) ? { ...r, status: 'Active' } : r
        );
      }
    }
  });

  setGames(nextGames);
  localStorage.setItem('allone-games', JSON.stringify(nextGames));
  setBrandRowsByGame(nextRows);
  localStorage.setItem('allone-brand-rows', JSON.stringify(nextRows));

  const events = ids.map((id, i) => {
    const game = games.find((g) => g.id === id);
    return {
      id: `status-${Date.now()}-${i}`,
      icon: turningOffMap[id] ? '⏸' : '▶',
      action: `${turningOffMap[id] ? 'Deactivated' : 'Activated'} game ${game.name}`,
      target: `Games · ${game.provider}`,
      person: 'You',
      timestamp: Date.now(),
      today: true,
    };
  });
  addActivity(events);
};



  return (
    <div className="workspace">
      <section className="card content-card">
        <div className="content-head">
          <h2>All content</h2>
        </div>

        <div className="tabs">
          {[['games', 'Games'], ['images', 'Images'], ['labels', 'Labels']].map(([id, name]) => (
            <button
              key={id}
              className={'tab' + (tab === id ? ' active' : '')}
              onClick={() => setTab(id)}
            >
              {name}
            </button>
          ))}
        </div>

        {tab === 'games' && (
          <GamesTab
            games={games}
            brandRowsByGame={brandRowsByGame}
            onReorder={stageReorder}
            onAddBrand={handleAddBrand}
            onAddGame={handleAddGame}
            onToggleStatus={toggleGameStatus}
            pendingCount={pendingChanges.length}
            onApply={() => setShowModal(true)}
          />
        )}
        {tab === 'images' && <ImagesTab />}
        {tab === 'labels' && (
          <LabelsTab
            labels={labels}
            onAddLabel={addLabel}
          />
        )}

        {tab !== 'games' && (
          <div className="table-footer">
            <span>
              Showing 1–5 of {tab === 'images' ? '1248 images' : '58 labels'}
            </span>
            <div className="pager">
              <span>5 per page ⌄</span>
              <button>‹</button>
              <button className="pager-current">1</button>
              <button>›</button>
            </div>
          </div>
        )}
      </section>

      <RPanel
          tip={TIPS[tab]}
          activities={activities}
          onViewActivityLog={() => onNavigate('activity-log')}
        />


      {showModal && (
        <ConfirmChangesModal
          pendingCount={pendingChanges.length}
          onClose={() => setShowModal(false)}
          onConfirm={applyChanges}
        />
      )}
    </div>
  );
}

function toggleExpand(set, id, setter) {
  const next = new Set(set);
  next.has(id) ? next.delete(id) : next.add(id);
  setter(next);
}

/* ---------- GAMES ---------- */

const PER_PAGE = 5;

function GamesTab({ games, brandRowsByGame, onReorder, onAddBrand, onAddGame, onToggleStatus, pendingCount, onApply }) {
  const [selected, setSelected] = useState(new Set());
  const [expanded, setExpanded] = useState(new Set(['g1', 'g2']));
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All statuses');
  const [provider, setProvider] = useState('All providers');
  const [showAddBrand, setShowAddBrand] = useState(false);
  const [showAddGame, setShowAddGame] = useState(false);
  const [page, setPage] = useState(1);

  const toggleSelect = (id) =>
    setSelected((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });

  const brandsCount = (g) => {
    const rows = brandRowsByGame[g.id];
    if (!rows) return '—';
    return `${rows.filter((b) => b.status === 'Active').length} / ${rows.length}`;
  };

  const filtered = games.filter(
    (g) =>
      (provider === 'All providers' || g.provider === provider) &&
      (status === 'All statuses' || g.status === status) &&
      (g.name + ' ' + g.provider).toLowerCase().includes(search.toLowerCase())
  );

  const selectedGames = [...selected]
  .map((id) => games.find((g) => g.id === id))
  .filter(Boolean);

const allDraft =
  selectedGames.length > 0 && selectedGames.every((g) => g.status === 'Draft');

const handleBulkToggle = () => {
  onToggleStatus(selectedGames.map((g) => g.id));
  setSelected(new Set());
};



  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const visible = filtered.slice((safePage - 1) * PER_PAGE, safePage * PER_PAGE);

  const gotoPage = (p) => {
    if (p < 1 || p > totalPages) return;
    setPage(p);
    setSelected(new Set());
  };

  return (
    <>
      <div className="toolbar">
        <div className="toolbar-search">
          <span>🔍</span>
          <input
            placeholder="Search by game or provider"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select value={provider} onChange={(e) => setProvider(e.target.value)}>
          {['All providers', 'Pragmatic Play', 'Evolution', 'Nova Games'].map((p) => (
            <option key={p}>{p}</option>
          ))}
        </select>
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          {['All statuses', 'Active', 'Mixed', 'Draft'].map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
        <button className="ghost-btn">☰ More filters</button>
      </div>

      <div className="bulk-bar">
        <span className="bulk-count">
          {selected.size} selected · {pendingCount} change{pendingCount === 1 ? '' : 's'}
        </span>
        <span className="bulk-divider" />
        <button
          className="bulk-btn green"
          disabled={selected.size === 0}
          onClick={() => setShowAddBrand(true)}
          style={selected.size === 0 ? { opacity: 0.5, cursor: 'default' } : {}}
        >
          ＋ Add new brand
        </button>
        <button className="bulk-btn green" onClick={() => setShowAddGame(true)}>
          ＋ Add new game
        </button>
          {selected.size > 0 && (
            <button className="bulk-btn green" onClick={handleBulkToggle}>
              {allDraft ? '▶ Activate selected' : '⏸ Deactivate selected'} ({selected.size})
            </button>
          )}

        <button
          className="bulk-apply"
          disabled={pendingCount === 0}
          onClick={onApply}
          style={pendingCount === 0 ? { opacity: 0.5, cursor: 'default' } : {}}
        >
          APPLY CHANGES
        </button>
      </div>

      <div className="table">
        <div className="table-head">
          <span className="col-check">
            <input
              type="checkbox"
              checked={visible.length > 0 && visible.every((g) => selected.has(g.id))}
              onChange={() => {
                const allSelected = visible.every((g) => selected.has(g.id));
                setSelected(allSelected ? new Set() : new Set(visible.map((g) => g.id)));
              }}
            />
          </span>

          <span>GAME</span><span>STATUS</span><span>BRANDS</span>
          <span>MAIN LABEL</span><span>MAIN ORDER</span><span />
        </div>

        {visible.map((g) => (
          <div key={g.id} className="table-block">
            <div
              className="table-row"
              onClick={() => g.id in brandRowsByGame && toggleExpand(expanded, g.id, setExpanded)}
            >
              <span className="col-check" onClick={(e) => e.stopPropagation()}>
                <input
                  type="checkbox"
                  checked={selected.has(g.id)}
                  onChange={() => toggleSelect(g.id)}
                />
              </span>
              <span className="cell-game">
                <span className="game-icon">{g.icon}</span>
                <span><b>{g.name}</b><small>{g.provider}</small></span>
              </span>
              <span><StatusChip status={g.status} /></span>
              <span className="cell-mid">
                {brandsCount(g)} {g.id in brandRowsByGame && brandRowsByGame[g.id].length > 0 && <span className="chev">⌄</span>}
              </span>
              <span><TagChip text={g.label} /></span>
              <span className="cell-mid">{g.order}</span>
              <span className="cell-mid">⋯</span>
            </div>

            {expanded.has(g.id) && brandRowsByGame[g.id] && brandRowsByGame[g.id].length > 0 && (
              <BrandRowsPanel
                rows={brandRowsByGame[g.id]}
                onReorder={(from, to, brandName) => onReorder(g.id, from, to, brandName)}
              />
            )}
          </div>
        ))}

        {visible.length === 0 && (
          <div className="table-row empty-row">No games match your filters</div>
        )}
      </div>

      <div className="table-footer">
        <span>
          Showing {filtered.length === 0 ? 0 : (safePage - 1) * PER_PAGE + 1}–
          {Math.min(safePage * PER_PAGE, filtered.length)} of {filtered.length} games
        </span>
        <div className="pager">
          <span>5 per page ⌄</span>
          <button onClick={() => gotoPage(safePage - 1)} disabled={safePage === 1}>‹</button>
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i}
              className={safePage === i + 1 ? 'pager-current' : ''}
              onClick={() => gotoPage(i + 1)}
            >
              {i + 1}
            </button>
          ))}
          <button onClick={() => gotoPage(safePage + 1)} disabled={safePage === totalPages}>›</button>
        </div>
      </div>

      {showAddBrand && (
        <AddBrandModal
          gameNames={visible.filter((g) => selected.has(g.id)).map((g) => g.name)}
          onClose={() => setShowAddBrand(false)}
          onConfirm={(data) => {
            onAddBrand(data, [...selected]);
            setSelected(new Set());
            setShowAddBrand(false);
          }}
        />
      )}

      {showAddGame && (
        <AddGameModal
          onClose={() => setShowAddGame(false)}
          onConfirm={(data) => {
            onAddGame(data);
            setShowAddGame(false);
          }}
        />
      )}
    </>
  );
}

/* ---------- IMAGES ---------- */

function ImagesTab() {
  const [search, setSearch] = useState('');
  const [type, setType] = useState('All types');

  const rows = IMAGES.filter(
    (i) =>
      (type === 'All types' || i.type === type) &&
      i.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <div className="toolbar">
        <div className="toolbar-search">
          <span>🔍</span>
          <input
            placeholder="Search by name or provider"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select value={type} onChange={(e) => setType(e.target.value)}>
          {['All types', 'Background', 'Icon', 'Title card', 'Logo'].map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
        <button className="ghost-btn">☰ More filters</button>
      </div>

      <div className="bulk-bar">
        <span className="bulk-count">0 selected</span>
        <span className="bulk-divider" />
        <button className="bulk-btn">Activate ⌄</button>
        <button className="bulk-btn green">＋ Add new image</button>
        <span className="bulk-apply">APPLY CHANGES</span>
      </div>

      <div className="table">
        <div className="table-head">
          <span className="col-check"><input type="checkbox" readOnly /></span>
          <span className="grow">IMAGE PREVIEW AND NAME</span>
          <span>TYPE</span><span>PRIVATE</span><span />
        </div>

        {rows.map((i) => (
          <div key={i.id} className="table-row">
            <span className="col-check"><input type="checkbox" /></span>
            <span className="cell-game grow">
              <span className="img-preview" style={{ background: i.previewBg }}>{i.preview}</span>
              <b>{i.name}</b>
            </span>
            <span><TagChip text={i.type} /></span>
            <span className="cell-mid">{i.isPrivate}</span>
            <span className="cell-mid">⋯</span>
          </div>
        ))}
      </div>
    </>
  );
}

/* ---------- LABELS ---------- */
function LabelsTab({ labels, onAddLabel }) {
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
    <>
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
        <button className="ghost-btn">☰ More filters</button>
      </div>

      <div className="bulk-bar">
        <span className="bulk-count">0 selected</span>
        <span className="bulk-divider" />
        <button className="bulk-btn green" onClick={() => setShowAddLabel(true)}>
          ＋ Add new label
        </button>
        <span className="bulk-apply">APPLY CHANGES</span>
      </div>

      <div className="table">
        <div className="table-head">
          <span className="col-check"><input type="checkbox" readOnly /></span>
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
              <span className="col-check" onClick={(e) => e.stopPropagation()}>
                <input type="checkbox" />
              </span>
              <span className="grow">
                <TagChip text={l.name} /> <span className="chev">⌄</span>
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

      {showAddLabel && (
        <AddLabelModal
          nextId={nextId}
          onClose={() => setShowAddLabel(false)}
          onConfirm={(data) => {
            onAddLabel(data);
            setShowAddLabel(false);
          }}
        />
      )}
    </>
  );
}


function StatusChip({ status }) {
  const cls = { Active: 'ok', Mixed: 'warn', Draft: 'muted', Inactive: 'muted' }[status] || 'muted';
  return <span className={'status-chip ' + cls}>{status}</span>;
}

function TagChip({ text }) {
  return <span className="tag-chip">{text}</span>;
}
