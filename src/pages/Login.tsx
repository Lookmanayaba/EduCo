import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/useApp';
import type { Role } from '../data/mockData';

const ROLES: { role: Role; label: string; desc: string; icon: string; color: string; bg: string }[] = [
  { role: 'parent', label: 'Parent', desc: 'Suivre la scolarité de votre enfant', icon: '👨‍👩‍👧', color: '#1a56db', bg: '#e8f0fe' },
  { role: 'student', label: 'Élève', desc: 'Consulter vos notes et devoirs', icon: '🎒', color: '#0e9f6e', bg: '#def7ec' },
  { role: 'teacher', label: 'Enseignant', desc: 'Gérer votre classe et vos élèves', icon: '👨‍🏫', color: '#7e3af2', bg: '#edebfe' },
  { role: 'admin', label: 'Administration', desc: 'Gérer l\'établissement', icon: '🏫', color: '#e3a008', bg: '#fdf3c7' },
];

export default function Login() {
  const [selected, setSelected] = useState<Role | null>(null);
  const { login } = useApp();
  const navigate = useNavigate();

  const handleLogin = () => {
    if (!selected) return;
    login(selected);
    navigate('/dashboard');
  };

  return (
    <div className="login-page">
      <div className="login-header">
        <div className="login-logo">
          <span className="login-logo__letter">E</span>
        </div>
        <h1 className="login-title">EduConnect</h1>
        <p className="login-subtitle">Plateforme éducative numérique pour suivre, communiquer et piloter la scolarité</p>
        <p className="login-school">Lycée Moderne de Cocody</p>
      </div>

      <div className="login-body">
        <p className="login-prompt">Choisissez votre profil pour continuer</p>

        <div className="role-grid">
          {ROLES.map(({ role, label, desc, icon, color, bg }) => (
            <button
              key={role}
              className={`role-card${selected === role ? ' selected' : ''}`}
              style={{ '--role-color': color, '--role-bg': bg } as React.CSSProperties}
              onClick={() => setSelected(role)}
            >
              <span className="role-card__icon">{icon}</span>
              <span className="role-card__label">{label}</span>
              <span className="role-card__desc">{desc}</span>
              {selected === role && (
                <span className="role-card__check">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
                    <path d="M5 12l5 5L19 7"/>
                  </svg>
                </span>
              )}
            </button>
          ))}
        </div>

        <button className="login-btn" onClick={handleLogin} disabled={!selected}>
          Se connecter
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </button>

        <p className="login-version">Version 1.0.0 • Année scolaire 2023-2024</p>
      </div>
    </div>
  );
}
