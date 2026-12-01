import { formatActivityTime } from '../utils/time';
import './RPanel.css';

export default function RPanel({ tip, activities = [], onViewActivityLog }) {
  const recent = activities.slice(0, 3);

  return (
    <aside className="right-col">
      <section className="card">
        <div className="panel-head">
          <h2 className="card-title">Recent activity</h2>
          <button className="link-btn" onClick={onViewActivityLog}>
            View full activity log →
          </button>
        </div>

        <div className="recent-list">
          {recent.map((e) => (
            <div key={e.id} className="recent-row">
              <span className="activity-icon">{e.icon}</span>
              <div className="recent-body">
                <div className="recent-action"><b>{e.action}</b></div>
                <div className="recent-meta">
                  {e.target} · {e.person}
                </div>
              </div>
              <span className="recent-time">{formatActivityTime(e.timestamp, e.time)}</span>
            </div>
          ))}

          {recent.length === 0 && (
            <div className="recent-empty">No activity yet</div>
          )}
        </div>
      </section>

      <section className="card">
        <h2 className="card-title">A little tip?</h2>
        <div className="tip">
          <span className="tip-check">✅</span>
          <p>{tip}</p>
        </div>
      </section>
    </aside>
  );
}
