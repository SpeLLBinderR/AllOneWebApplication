import RightPanel from '../components/RPanel';
import './ContentHub.css';

const TIPS = {
  'Brands': 'Brands represent individual casinos. Add one to start assigning content to it.',
  'Activity log': 'Filter the log by teammate or action type to find any change quickly.',
  'Team & access': 'Give editors access only to the brands they actually work with.',
  'Media library': 'Upload once — reuse the same asset across any number of brands.',
  'Labels': 'Labels drive lobby ordering: Featured shows first, Promo second.',
  'Settings': 'Workspace name, timezone and notification preferences live here.',
  'Help Center': 'Search the docs or contact support if anything is unclear.',
};

export default function PlaceholderPage({ title, message }) {
  return (
    <div className="placeholder">
      <h2>{title}</h2>
      <p>{message}</p>
    </div>
  );
}
