import { NAV_ITEMS } from '../App';
import './Sidebar.css';

export default function Sidebar({ active, onNavigate, user }) {
  const sections = [
    { title: 'WORKSPACE', items: NAV_ITEMS.filter((i) => i.section === 'WORKSPACE') },
    { title: 'MANAGE',    items: NAV_ITEMS.filter((i) => i.section === 'MANAGE') },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">ALLONE</div>
      <div className="sidebar-slogan">All your needs,<br />One app</div>

      {sections.map((s) => (
        <div key={s.title}>
          <div className="sidebar-section">{s.title}</div>
          {s.items.map((item) => (
            <button
              key={item.id}
              className={'sidebar-item' + (active === item.id ? ' active' : '')}
              onClick={() => onNavigate(item.id)}
            >
              <span className="sidebar-icon">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </div>
      ))}

      <div className="sidebar-bottom">
        <button
          className={'sidebar-item' + (active === 'help-center' ? ' active' : '')}
          onClick={() => onNavigate('help-center')}
        >
          <span className="sidebar-icon">❓</span> Help Center
        </button>
        <div className="sidebar-user">
          <div className="sidebar-user-name">{user.name}</div>
          <div className="sidebar-user-role">{user.role} ⌄</div>
        </div>
      </div>
    </aside>
  );
}
