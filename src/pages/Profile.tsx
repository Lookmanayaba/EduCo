import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import BottomNav from '../components/BottomNav';
import { useApp } from '../context/useApp';
import { SCHOOL_PROFILE } from '../data/mockData';
import type { Role } from '../data/mockData';

const SETTINGS_KEY = 'eduk.settings.v1';

export default function Profile() {
  const { user, role, unreadMessages, logout, login, updateUser, activityLog } = useApp();
  const navigate = useNavigate();
  const [settings, setSettings] = useState(() => {
    const fallback = { push: true, email: true, sms: false, darkMode: false };
    if (typeof window === 'undefined') return fallback;
    const raw = window.localStorage.getItem(SETTINGS_KEY);
    return raw ? { ...fallback, ...JSON.parse(raw) } : fallback;
  });

  const initials = useMemo(() => user?.avatar ?? 'ED', [user]);
  const roleOptions: Role[] = ['parent', 'student', 'teacher', 'admin'];

  const toggle = (key: keyof typeof settings) => {
    setSettings((prev: typeof settings) => {
      const next = { ...prev, [key]: !prev[key] };
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(SETTINGS_KEY, JSON.stringify(next));
      }
      return next;
    });
  };

  return (
    <div className="page">
      <Header title="Profil" showBack />
      <main className="page-content">
        <div className="page-intro">
          <p className="page-intro__eyebrow">Compte</p>
          <h2 className="page-intro__title">{user?.firstName} {user?.name}</h2>
          <p className="page-intro__text">{SCHOOL_PROFILE.name} · {role} · {unreadMessages} message(s) non lu(s)</p>
        </div>

        <div className="profile-hero">
          <div className="profile-hero__avatar">{initials}</div>
          <div className="profile-hero__content">
            <p className="profile-hero__name">{user?.firstName} {user?.name}</p>
            <p className="profile-hero__meta">{user?.email}</p>
            <p className="profile-hero__meta">{user?.phone}</p>
          </div>
        </div>

        <section className="section">
          <h3 className="section-title">Préférences</h3>
          <div className="mini-stack">
            <button className="setting-row" onClick={() => toggle('push')}>
              <div>
                <p className="setting-row__title">Notifications push</p>
                <p className="setting-row__text">Recevoir les alertes importantes sur le téléphone.</p>
              </div>
              <span className={`setting-toggle${settings.push ? ' on' : ''}`} />
            </button>
            <button className="setting-row" onClick={() => toggle('email')}>
              <div>
                <p className="setting-row__title">E-mails automatiques</p>
                <p className="setting-row__text">Résumés des notes, devoirs et messages.</p>
              </div>
              <span className={`setting-toggle${settings.email ? ' on' : ''}`} />
            </button>
            <button className="setting-row" onClick={() => toggle('sms')}>
              <div>
                <p className="setting-row__title">Alertes SMS</p>
                <p className="setting-row__text">Option premium pour les notifications urgentes.</p>
              </div>
              <span className={`setting-toggle${settings.sms ? ' on' : ''}`} />
            </button>
            <button className="setting-row" onClick={() => toggle('darkMode')}>
              <div>
                <p className="setting-row__title">Mode visuel</p>
                <p className="setting-row__text">Activer un thème plus contrasté pour lecture prolongée.</p>
              </div>
              <span className={`setting-toggle${settings.darkMode ? ' on' : ''}`} />
            </button>
          </div>
        </section>

        <section className="section">
          <h3 className="section-title">Changer le rôle</h3>
          <div className="mini-stack">
            {roleOptions.map(option => (
              <button key={option} className="role-link-card role-link-card--blue" onClick={() => login(option)}>
                <div>
                  <p className="role-link-card__title">{option}</p>
                  <p className="role-link-card__text">Basculer vers un autre profil de démonstration.</p>
                </div>
                <span className="role-link-card__cta">{role === option ? 'Actif' : 'Basculer'}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="section">
          <h3 className="section-title">Avatar</h3>
          <div className="mini-card mini-card--soft">
            <div className="form-grid">
              <input
                className="text-input"
                value={user?.avatar ?? ''}
                onChange={(e) => updateUser({ avatar: e.target.value })}
                placeholder="Initiales"
                autoComplete="off"
              />
              <input
                className="text-input"
                value={user?.phone ?? ''}
                onChange={(e) => updateUser({ phone: e.target.value })}
                placeholder="Téléphone"
                inputMode="tel"
              />
            </div>
          </div>
        </section>

        <section className="section">
          <h3 className="section-title">Établissement</h3>
          <div className="mini-card mini-card--soft">
            <p className="mini-card__title">{SCHOOL_PROFILE.name}</p>
            <p className="mini-card__text">{SCHOOL_PROFILE.address}</p>
            <p className="mini-card__text">{SCHOOL_PROFILE.contact}</p>
          </div>
        </section>

        <section className="section">
          <h3 className="section-title">Activité récente</h3>
          <div className="mini-stack">
            {activityLog.slice(0, 5).map(item => (
              <div key={item.id} className="mini-card mini-card--soft">
                <p className="mini-card__title">{item.title}</p>
                <p className="mini-card__text">{item.detail} · {new Date(item.date).toLocaleString('fr-FR')}</p>
              </div>
            ))}
            {activityLog.length === 0 && (
              <div className="mini-card mini-card--soft">
                <p className="mini-card__title">Aucune activité</p>
                <p className="mini-card__text">Les actions simulées apparaîtront ici.</p>
              </div>
            )}
          </div>
        </section>

        <section className="section">
          <button className="role-link-card role-link-card--orange" onClick={logout}>
            <div>
              <p className="role-link-card__title">Se déconnecter</p>
              <p className="role-link-card__text">Fermer la session actuelle et revenir à l’écran d’accueil.</p>
            </div>
            <span className="role-link-card__cta">Quitter</span>
          </button>
        </section>

        <section className="section">
          <button className="role-link-card role-link-card--purple" onClick={() => navigate('/history')}>
            <div>
              <p className="role-link-card__title">Voir l’historique</p>
              <p className="role-link-card__text">Consulter les actions enregistrées localement.</p>
            </div>
            <span className="role-link-card__cta">Ouvrir</span>
          </button>
        </section>
      </main>
      <BottomNav />
    </div>
  );
}
