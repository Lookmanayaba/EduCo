import { useLocation, useNavigate } from 'react-router-dom';
import { useApp } from '../context/useApp';

const NAV_ITEMS = [
  {
    path: '/dashboard',
    label: 'Accueil',
    icon: (active: boolean) => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill={active ? 'currentColor' : 'none'} stroke={active ? 'none' : 'currentColor'} strokeWidth="1.8">
        <path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z"/>
        <path d="M9 21V12h6v9" fill="none" stroke={active ? 'white' : 'currentColor'} strokeWidth="1.8"/>
      </svg>
    ),
  },
  {
    path: '/grades',
    label: 'Notes',
    icon: (active: boolean) => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
        <rect x="3" y="3" width="18" height="18" rx="3" fill={active ? 'currentColor' : 'none'} stroke={active ? 'none' : 'currentColor'}/>
        <path d="M8 12h8M8 8h5M8 16h6" stroke={active ? 'white' : 'currentColor'} strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    path: '/homework',
    label: 'Devoirs',
    icon: (active: boolean) => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill={active ? 'currentColor' : 'none'} stroke={active ? 'none' : 'currentColor'} strokeWidth="1.8">
        <path d="M4 4a2 2 0 012-2h8l6 6v12a2 2 0 01-2 2H6a2 2 0 01-2-2V4z"/>
        <path d="M14 2v6h6" fill="none" stroke={active ? 'white' : 'currentColor'} strokeWidth="1.8"/>
        <path d="M8 13h8M8 17h5" fill="none" stroke={active ? 'white' : 'currentColor'} strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    path: '/messages',
    label: 'Messages',
    icon: (active: boolean) => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill={active ? 'currentColor' : 'none'} stroke={active ? 'none' : 'currentColor'} strokeWidth="1.8">
        <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2v10z"/>
      </svg>
    ),
  },
  {
    path: '/schedule',
    label: 'Emploi du temps',
    icon: (active: boolean) => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill={active ? 'currentColor' : 'none'} stroke={active ? 'none' : 'currentColor'} strokeWidth="1.8">
        <rect x="3" y="4" width="18" height="18" rx="2" fill={active ? 'currentColor' : 'none'} stroke={active ? 'none' : 'currentColor'}/>
        <path d="M8 2v4M16 2v4M3 10h18" fill="none" stroke={active ? 'white' : 'currentColor'} strokeWidth="1.8" strokeLinecap="round"/>
        <circle cx="8" cy="15" r="1.2" fill={active ? 'white' : 'currentColor'}/>
        <circle cx="12" cy="15" r="1.2" fill={active ? 'white' : 'currentColor'}/>
        <circle cx="16" cy="15" r="1.2" fill={active ? 'white' : 'currentColor'}/>
      </svg>
    ),
  },
];

export default function BottomNav() {
  const location = useLocation();
  const navigate = useNavigate();
  const { unreadMessages } = useApp();

  return (
    <nav className="bottom-nav">
      {NAV_ITEMS.map((item) => {
        const active = location.pathname === item.path;
        return (
          <button
            key={item.path}
            className={`bottom-nav__item${active ? ' active' : ''}`}
            onClick={() => navigate(item.path)}
            aria-label={item.label}
          >
            <span className="bottom-nav__icon">
              {item.icon(active)}
              {item.path === '/messages' && unreadMessages > 0 && (
                <span className="bottom-nav__badge">{unreadMessages}</span>
              )}
            </span>
            <span className="bottom-nav__label">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
