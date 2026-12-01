import { useState } from 'react';
import { formatActivityTime } from '../utils/time';
import './ActivityLog.css';

const PER_PAGE = 7;

export default function ActivityLog({ activities }) {
  const [search, setSearch] = useState('');
  const [brandFilter, setBrandFilter] = useState('All brands');
  const [memberFilter, setMemberFilter] = useState('All members');
  const [page, setPage] = useState(1);

  
  const filtered = activities.filter((e) => {
    const q = search.toLowerCase();
    const matchesSearch =
      e.action.toLowerCase().includes(q) ||
      e.target.toLowerCase().includes(q) ||
      (e.person || '').toLowerCase().includes(q);
    const matchesBrand = brandFilter === 'All brands' || e.target.includes(brandFilter);
    const matchesMember = memberFilter === 'All members' || (e.person || '').includes(memberFilter);
    return matchesSearch && matchesBrand && matchesMember;
  });

  
  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);
  const startOfYesterday = startOfToday.getTime() - 24 * 60 * 60 * 1000;
  //const startOfTwoDaysAgo = startOfYesterday - 24 * 60 * 60 * 1000;

  const isToday = (e) =>
    e.timestamp ? e.timestamp >= startOfToday.getTime() : e.today;
  const isYesterday = (e) =>
    e.timestamp
      ? e.timestamp >= startOfYesterday && !isToday(e)
      : !e.today;

  const groups = [
    ['TODAY', filtered.filter(isToday)],
    ['YESTERDAY', filtered.filter(isYesterday)],
    ['EARLIER', filtered.filter((e) => !isToday(e) && !isYesterday(e))],
  ];

  
  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const visibleIds = new Set(
    filtered.slice((safePage - 1) * PER_PAGE, safePage * PER_PAGE).map((e) => e.id)
  );
  const visibleGroups = groups.map(
    ([label, events]) => [label, events.filter((e) => visibleIds.has(e.id))]
  ).filter(([, events]) => events.length > 0);

  return (
    <div className="workspace">
      <section className="card activity-card">
        <div className="activity-head">
          <h2>Recent activity</h2>
        </div>

        <div className="tabs">
          <button className="tab active">All activity</button>
        </div>

        <div className="toolbar">
          <div className="toolbar-search">
            <span>🔍</span>
            <input
              placeholder="Search activity…"
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            />
          </div>
          <select value={brandFilter} onChange={(e) => setBrandFilter(e.target.value)}>
            {['All brands', 'Atlas Games', 'Nova Games', 'Orbit Casino'].map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
          <select value={memberFilter} onChange={(e) => setMemberFilter(e.target.value)}>
            {['All members', 'Emma Wilson', 'Daniel Kim', 'You'].map((m) => (
              <option key={m}>{m}</option>
            ))}
          </select>
        </div>

        <div className="activity-list">
          {visibleGroups.map(([label, events]) => (
            <div key={label}>
              <div className="activity-section-head">{label}</div>
              {events.map((e) => (
                <ActivityRow
                  key={e.id}
                  icon={e.icon}
                  action={e.action}
                  target={e.target}
                  person={e.person}
                  time={formatActivityTime(e.timestamp, e.time)}
                />
              ))}
            </div>
          ))}

          {filtered.length === 0 && (
            <div className="empty-row">No activity matches your filters</div>
          )}
        </div>

        <div className="table-footer">
          <span>
            Showing {filtered.length === 0 ? 0 : (safePage - 1) * PER_PAGE + 1}–
            {Math.min(safePage * PER_PAGE, filtered.length)} of {filtered.length} events
          </span>
          <div className="pager">
            <span>7 per page ⌄</span>
            <button onClick={() => setPage(safePage - 1)} disabled={safePage === 1}>‹</button>
            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i}
                className={safePage === i + 1 ? 'pager-current' : ''}
                onClick={() => setPage(i + 1)}
              >
                {i + 1}
              </button>
            ))}
            <button onClick={() => setPage(safePage + 1)} disabled={safePage === totalPages}>›</button>
          </div>
        </div>
      </section>

      <aside className="right-col">
        <section className="card">
          <h2 className="card-title">Activity overview</h2>
          <p className="overview-sub">Last 7 days · All brands</p>
          <div className="overview-total">{activities.length}</div>
          <div className="overview-caption">workspace changes</div>
          <div className="overview-rows">
            <OverviewRow icon="✅" label="Game updates" value={activities.filter((a) => a.target.startsWith('Games')).length} />
            <OverviewRow icon="🖼" label="Image updates" value={activities.filter((a) => a.target.startsWith('Images')).length} />
            <OverviewRow icon="🏷" label="Label updates" value={activities.filter((a) => a.target.startsWith('Labels')).length} />
          </div>
        </section>

        <section className="card">
          <h2 className="card-title">A little tip?</h2>
          <div className="tip">
            <span className="tip-check">✅</span>
            <p>Use filters to find changes by name, brand or team member. Your newest workspace updates appear first.</p>
          </div>
        </section>
      </aside>
    </div>
  );
}

function ActivityRow({ icon, action, target, person, time }) {
  return (
    <div className="activity-row">
      <span className="activity-icon">{icon}</span>
      <div className="activity-body">
        <div className="activity-top">
          <b>{action}</b>
        </div>
        <div className="activity-target">{target}</div>
        <div className="activity-person">{person}</div>
      </div>
      <div className="activity-time">{time}</div>
    </div>
  );
}

function OverviewRow({ icon, label, value }) {
  return (
    <div className="overview-row">
      <span className="overview-icon">{icon}</span>
      <span className="overview-label">{label}</span>
      <span className="overview-value">{value}</span>
    </div>
  );
}
