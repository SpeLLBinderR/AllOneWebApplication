import { useState } from 'react';
import Login from './Login';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import ContentHub from './pages/ContentHub';
import BrandsPage from './pages/BrandsPage';
import ActivityLog from './pages/ActivityLog';
import PlaceholderPage from './pages/PlaceholderPage';
import { DEFAULT_ACTIVITY } from './data/initialActivity';
import './App.css';

export const NAV_ITEMS = [
  { id: 'content-hub',   section: 'WORKSPACE', label: 'Content hub',   icon: '🗂' },
  { id: 'brands',        section: 'WORKSPACE', label: 'Brands',        icon: '🏦' },
  { id: 'activity-log',  section: 'WORKSPACE', label: 'Activity log',  icon: '🕓' },
  { id: 'team-access',   section: 'WORKSPACE', label: 'Team & access', icon: '👥' },
  { id: 'media-library', section: 'MANAGE',    label: 'Media library', icon: '🖼' },
  { id: 'labels',        section: 'MANAGE',    label: 'Labels',        icon: '🏷' },
  { id: 'settings',      section: 'MANAGE',    label: 'Settings',      icon: '⚙️' },
  { id: 'help-center',   section: '',          label: 'Help Center',   icon: '❓' },
];

const PLACEHOLDER_TEXT = {
  'brands':        'Manage all brands available in your workspace.',
  'activity-log':  'Full chronological log of everything happening in the workspace.',
  'team-access':   'Invite teammates and manage their permissions here.',
  'media-library': 'Central storage for every asset in the workspace.',
  'labels':        'Create and organize labels used across games and images.',
  'settings':      'Workspace settings and preferences.',
  'help-center':   'Guides, FAQs and support.',
};

const INITIAL_BRANDS = [
  { name: 'Atlas Games', market: 'United Kingdom' },
  { name: "Luna's Luck", market: 'Sweden' },
  { name: 'Nova Games', market: 'Finland' },
  { name: 'Verde Casino', market: 'Germany' },
  { name: "Thunder God's Choice", market: 'Canada' },
  { name: 'Orbit Casino', market: 'New Zealand' },
  { name: 'Coral Games', market: 'Ireland' },
  { name: 'Summit Cards and Chips', market: 'Denmark' },
  { name: 'Carma Gaming', market: 'Germany'},
];


export default function App() {
  // ВСЕ хуки — до раннего return
  const [user, setUser] = useState(null);
  const [page, setPage] = useState('content-hub');

  const [activities, setActivities] = useState(() => {
    const saved = localStorage.getItem('allone-activities');
    return saved ? JSON.parse(saved) : DEFAULT_ACTIVITY;
  });

  const [brands, setBrands] = useState(() => {
    const saved = localStorage.getItem('allone-brands');
    return saved ? JSON.parse(saved) : INITIAL_BRANDS;
  });

  const addActivity = (events) => {
    setActivities((prev) => {
      const next = [...events, ...prev];
      localStorage.setItem('allone-activities', JSON.stringify(next));
      return next;
    });
  };

  const addBrand = (data) => {
    setBrands((prev) => {
      if (prev.some((b) => b.name === data.name)) return prev;
      const next = [{ name: data.name, market: data.market }, ...prev];
      localStorage.setItem('allone-brands', JSON.stringify(next));
      return next;
    });
  };


  // Ранний return — только ПОСЛЕ всех хуков
  if (!user) {
    return (
      <Login onLogin={() => setUser({ name: 'Dmitriy Haudurovich', role: 'Admin' })} />
    );
  }

  return (
    <div className="shell">
      <Sidebar active={page} onNavigate={setPage} user={user} />
      <div className="main">
        <TopBar />
        {page === 'content-hub' ? (
          <ContentHub
            onNavigate={setPage}
            addActivity={addActivity}
            addBrand={addBrand}
            activities={activities}
          />
        ) : page === 'brands' ? (
          <BrandsPage brands={brands} />
        ) : page === 'activity-log' ? (
          <ActivityLog activities={activities} />
        ) : (
          <PlaceholderPage
            title={NAV_ITEMS.find((i) => i.id === page).label}
            message={PLACEHOLDER_TEXT[page]}
          />
        )}
      </div>
    </div>
  );
}
