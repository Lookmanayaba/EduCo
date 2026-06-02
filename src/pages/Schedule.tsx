import { useState } from 'react';
import Header from '../components/Header';
import BottomNav from '../components/BottomNav';
import { SCHEDULE, ABSENCES } from '../data/mockData';

const DAYS = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi'];
const SHORT_DAYS = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven'];

export default function Schedule() {
  const today = new Date().getDay(); // 0=Sun,1=Mon...
  const defaultDay = (today >= 1 && today <= 5) ? today - 1 : 0;
  const [activeDay, setActiveDay] = useState(defaultDay);
  const [view, setView] = useState<'schedule' | 'absences'>('schedule');

  const daySlots = SCHEDULE.filter(s => s.day === activeDay)
    .sort((a, b) => a.startTime.localeCompare(b.startTime));

  const justified = ABSENCES.filter(a => a.justified).length;
  const notJustified = ABSENCES.filter(a => !a.justified).length;

  return (
    <div className="page">
      <Header title="Planning" />
      <main className="page-content">
        <div className="page-intro">
          <p className="page-intro__eyebrow">Organisation</p>
          <h2 className="page-intro__title">Emploi du temps et présences</h2>
          <p className="page-intro__text">Bascule entre le planning de la semaine et l’historique des absences ou retards.</p>
        </div>

        <div className="view-toggle">
          <button className={`view-toggle__btn${view === 'schedule' ? ' active' : ''}`} onClick={() => setView('schedule')}>
            📅 Emploi du temps
          </button>
          <button className={`view-toggle__btn${view === 'absences' ? ' active' : ''}`} onClick={() => setView('absences')}>
            📋 Absences
          </button>
        </div>

        {view === 'schedule' && (
          <>
            <div className="day-selector">
              {SHORT_DAYS.map((d, i) => (
                <button
                  key={d}
                  className={`day-btn${activeDay === i ? ' active' : ''}`}
                  onClick={() => setActiveDay(i)}
                >
                  <span className="day-btn__label">{d}</span>
                </button>
              ))}
            </div>

            <div className="schedule-header">
              <h3 className="section-title">{DAYS[activeDay]}</h3>
              <span className="schedule-count">{daySlots.length} cours</span>
            </div>

            {daySlots.length === 0 ? (
              <div className="empty-state">
                <span className="empty-state__icon">🎉</span>
                <p className="empty-state__text">Pas de cours ce jour !</p>
              </div>
            ) : (
                <div className="schedule-list">
                {daySlots.map((slot) => (
                  <div key={slot.id} className="schedule-slot">
                    <div className="schedule-slot__time">
                      <span>{slot.startTime}</span>
                      <div className="schedule-slot__line"/>
                      <span>{slot.endTime}</span>
                    </div>
                    <div className="schedule-slot__card" style={{ borderLeftColor: slot.color }}>
                      <div className="schedule-slot__top">
                        <span className="schedule-slot__subject">{slot.subject}</span>
                        <span className="schedule-slot__room">
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"/>
                          </svg>
                          {slot.room}
                        </span>
                      </div>
                      <p className="schedule-slot__teacher">{slot.teacher}</p>
                      <div className="schedule-slot__pill" style={{ background: slot.color + '20', color: slot.color }}>
                        {slot.startTime} – {slot.endTime}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {view === 'absences' && (
          <>
            <div className="abs-summary">
              <div className="abs-summary__item abs-summary__item--red">
                <span className="abs-summary__val">{notJustified}</span>
                <span className="abs-summary__lbl">Non justifiées</span>
              </div>
              <div className="abs-summary__item abs-summary__item--green">
                <span className="abs-summary__val">{justified}</span>
                <span className="abs-summary__lbl">Justifiées</span>
              </div>
              <div className="abs-summary__item abs-summary__item--blue">
                <span className="abs-summary__val">{ABSENCES.length}</span>
                <span className="abs-summary__lbl">Total</span>
              </div>
            </div>

            <section className="section">
              <h3 className="section-title">Historique</h3>
              {ABSENCES.map(a => (
                <div key={a.id} className={`absence-card${a.justified ? ' absence-card--ok' : ' absence-card--nok'}`}>
                  <div className="absence-card__left">
                    <span className={`absence-card__badge${a.justified ? ' ok' : ' nok'}`}>
                      {a.type === 'retard' ? '⏰ Retard' : '🚫 Absence'}
                    </span>
                    <p className="absence-card__subject">{a.subject}</p>
                    <p className="absence-card__time">{a.startTime} – {a.endTime}</p>
                    {a.justification && <p className="absence-card__justif">✓ {a.justification}</p>}
                  </div>
                  <div className="absence-card__right">
                    <p className="absence-card__date">
                      {new Date(a.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })}
                    </p>
                    <span className={`absence-card__status${a.justified ? ' ok' : ' nok'}`}>
                      {a.justified ? 'Justifiée' : 'Non justifiée'}
                    </span>
                  </div>
                </div>
              ))}
            </section>
          </>
        )}
      </main>
      <BottomNav />
    </div>
  );
}
