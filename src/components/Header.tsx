import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/useApp';

interface HeaderProps {
  title: string;
  showBack?: boolean;
  rightAction?: React.ReactNode;
}

export default function Header({ title, showBack = false, rightAction }: HeaderProps) {
  const navigate = useNavigate();
  const { user } = useApp();

  return (
    <header className="app-header">
      <div className="app-header__left">
        {showBack ? (
          <button className="app-header__back" onClick={() => navigate(-1)} aria-label="Retour">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M19 12H5M12 5l-7 7 7 7"/>
            </svg>
          </button>
        ) : (
          <div className="app-header__logo">
            <span className="app-header__logo-icon">E</span>
          </div>
        )}
        <h1 className="app-header__title">{title}</h1>
      </div>
      <div className="app-header__right">
        {rightAction}
        {user && (
          <button className="app-header__avatar" onClick={() => navigate('/profile')} title="Profil" aria-label="Profil">
            <span>{user.avatar}</span>
          </button>
        )}
      </div>
    </header>
  );
}
