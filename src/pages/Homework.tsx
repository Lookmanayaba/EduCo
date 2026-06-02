import { useState } from 'react';
import Header from '../components/Header';
import BottomNav from '../components/BottomNav';
import { HOMEWORK } from '../data/mockData';
import type { Homework as HW } from '../data/mockData';

const FILTERS = ['Tous', 'À faire', 'Terminés', 'Urgents'];
const TYPE_ICONS: Record<string, string> = {
  devoir: '📝', exercice: '✏️', lecture: '📖', revision: '🔄',
};

export default function Homework() {
  const [filter, setFilter] = useState('Tous');
  const [items, setItems] = useState<HW[]>(HOMEWORK);

  const toggle = (id: string) => {
    setItems(prev => prev.map(h => h.id === id ? { ...h, done: !h.done } : h));
  };

  const filtered = items.filter(h => {
    if (filter === 'À faire') return !h.done;
    if (filter === 'Terminés') return h.done;
    if (filter === 'Urgents') return h.urgent && !h.done;
    return true;
  });

  const pending = items.filter(h => !h.done).length;

  return (
    <div className="page">
      <Header title="Devoirs" />
      <main className="page-content">
        <div className="page-intro">
          <p className="page-intro__eyebrow">Suivi des travaux</p>
          <h2 className="page-intro__title">Devoirs et exercices</h2>
          <p className="page-intro__text">Consulte les travaux publiés, marque les devoirs faits et repère rapidement les urgences.</p>
        </div>

        <div className="hw-summary">
          <div className="hw-summary__item">
            <span className="hw-summary__val">{items.length}</span>
            <span className="hw-summary__lbl">Total</span>
          </div>
          <div className="hw-summary__item">
            <span className="hw-summary__val" style={{ color: 'var(--warning)' }}>{pending}</span>
            <span className="hw-summary__lbl">À faire</span>
          </div>
          <div className="hw-summary__item">
            <span className="hw-summary__val" style={{ color: 'var(--secondary)' }}>{items.length - pending}</span>
            <span className="hw-summary__lbl">Terminés</span>
          </div>
          <div className="hw-summary__item">
            <span className="hw-summary__val" style={{ color: 'var(--danger)' }}>{items.filter(h => h.urgent && !h.done).length}</span>
            <span className="hw-summary__lbl">Urgents</span>
          </div>
        </div>

        <div className="filter-tabs">
          {FILTERS.map(f => (
            <button key={f} className={`filter-tab${filter === f ? ' active' : ''}`} onClick={() => setFilter(f)}>
              {f}
            </button>
          ))}
        </div>

        <section className="section">
          {filtered.length === 0 && (
            <div className="empty-state">
              <span className="empty-state__icon">🎉</span>
              <p className="empty-state__text">Aucun devoir dans cette catégorie</p>
            </div>
          )}
          {filtered.map(hw => (
            <div key={hw.id} className={`hw-item${hw.done ? ' hw-item--done' : ''}${hw.urgent && !hw.done ? ' hw-item--urgent' : ''}`}>
              <button className={`hw-item__check${hw.done ? ' checked' : ''}`} onClick={() => toggle(hw.id)} aria-label="Marquer comme fait">
                {hw.done && (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round">
                    <path d="M5 12l5 5L19 7"/>
                  </svg>
                )}
              </button>
              <div className="hw-item__body">
                <div className="hw-item__top">
                  <span className="hw-item__type-icon">{TYPE_ICONS[hw.type]}</span>
                  <span className="hw-item__subject" style={{ color: hw.subjectColor }}>{hw.subject}</span>
                  {hw.urgent && !hw.done && <span className="hw-item__urgent-badge">Urgent</span>}
                </div>
                <p className="hw-item__title">{hw.title}</p>
                <p className="hw-item__desc">{hw.description}</p>
                <p className="hw-item__due">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="4" width="18" height="18" rx="2"/><path d="M8 2v4M16 2v4M3 10h18"/>
                  </svg>
                  Pour le {new Date(hw.dueDate).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}
                </p>
              </div>
            </div>
          ))}
        </section>
      </main>
      <BottomNav />
    </div>
  );
}
