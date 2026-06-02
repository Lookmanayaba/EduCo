import { useState } from 'react';
import Header from '../components/Header';
import BottomNav from '../components/BottomNav';
import { SUBJECTS, getGeneralAverage } from '../data/mockData';
import type { Subject } from '../data/mockData';

function gradeColor(v: number) {
  if (v >= 14) return '#0e9f6e';
  if (v >= 10) return '#e3a008';
  return '#e02424';
}
function gradeBg(v: number) {
  if (v >= 14) return '#def7ec';
  if (v >= 10) return '#fdf3c7';
  return '#fde8e8';
}

export default function Grades() {
  const [selected, setSelected] = useState<Subject | null>(null);
  const generalAvg = getGeneralAverage();

  if (selected) {
    return (
      <div className="page">
        <Header title={selected.name} showBack />
        <main className="page-content">
          <div className="subject-hero" style={{ background: `linear-gradient(135deg, ${selected.color} 0%, #3b82f6 55%, #7c3aed 100%)` }}>
            <div className="subject-hero__icon">{selected.icon}</div>
            <div className="subject-hero__info">
              <p className="subject-hero__teacher">{selected.teacher}</p>
              <h2 className="subject-hero__title">{selected.name}</h2>
              <p className="subject-hero__coeff">Coefficient {selected.coefficient} · {selected.grades.length} évaluations</p>
            </div>
            <div className="subject-hero__avg">
              <span className="subject-hero__avg-value">{selected.average}</span>
              <span className="subject-hero__avg-label">/20</span>
            </div>
          </div>

          <div className="compare-card">
            <div className="compare-card__item">
              <span className="compare-card__val" style={{ color: gradeColor(selected.average) }}>{selected.average}</span>
              <span className="compare-card__lbl">Ma moyenne</span>
            </div>
            <div className="compare-card__divider"/>
            <div className="compare-card__item">
              <span className="compare-card__val" style={{ color: gradeColor(selected.classAverage) }}>{selected.classAverage}</span>
              <span className="compare-card__lbl">Moy. classe</span>
            </div>
          </div>

          <section className="section">
            <h3 className="section-title">Détail des notes</h3>
            {selected.grades.map(g => (
              <div key={g.id} className="grade-detail-card">
                <div className="grade-detail-card__top">
                  <div>
                    <p className="grade-detail-card__type">{g.type}</p>
                    <p className="grade-detail-card__date">{new Date(g.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                    <p className="grade-detail-card__coeff">Coefficient {g.coefficient}</p>
                  </div>
                  <div className="grade-badge" style={{ background: gradeBg(g.value / g.maxValue * 20), color: gradeColor(g.value / g.maxValue * 20) }}>
                    <span className="grade-badge__val">{g.value}</span>
                    <span className="grade-badge__max">/{g.maxValue}</span>
                  </div>
                </div>
                {g.comment && (
                  <p className="grade-detail-card__comment">💬 {g.comment}</p>
                )}
              </div>
            ))}
          </section>
        </main>
        <BottomNav />
      </div>
    );
  }

  return (
    <div className="page">
      <Header title="Notes" />
      <main className="page-content">
        <div className="avg-hero">
          <div className="avg-hero__ring" style={{ '--avg-color': gradeColor(generalAvg) } as React.CSSProperties}>
            <svg width="120" height="120" viewBox="0 0 120 120">
              <circle cx="60" cy="60" r="50" fill="none" stroke="#e5e7eb" strokeWidth="8"/>
              <circle
                cx="60" cy="60" r="50" fill="none"
                stroke={gradeColor(generalAvg)} strokeWidth="8"
                strokeDasharray={`${(generalAvg / 20) * 314} 314`}
                strokeDashoffset="78.5"
                strokeLinecap="round"
                transform="rotate(-90 60 60)"
              />
            </svg>
            <div className="avg-hero__center">
              <span className="avg-hero__value">{generalAvg}</span>
              <span className="avg-hero__max">/20</span>
            </div>
          </div>
          <p className="avg-hero__label">Moyenne générale</p>
          <p className="avg-hero__period">3ème Trimestre • 2023-2024</p>
        </div>

        <section className="section">
          <h3 className="section-title">Par matière</h3>
          <p className="section-subtitle">Toucher une matière pour consulter le détail des évaluations et comparer avec la classe.</p>
          {SUBJECTS.map(s => (
            <button key={s.id} className="subject-row" onClick={() => setSelected(s)}>
              <div className="subject-row__icon" style={{ background: s.color + '20', color: s.color }}>
                {s.icon}
              </div>
              <div className="subject-row__info">
                <span className="subject-row__name">{s.name}</span>
                <span className="subject-row__teacher">{s.teacher}</span>
              </div>
              <div className="subject-row__right">
                <div className="subject-row__avg" style={{ background: gradeBg(s.average), color: gradeColor(s.average) }}>
                  {s.average}
                </div>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2" strokeLinecap="round">
                  <path d="M9 18l6-6-6-6"/>
                </svg>
              </div>
            </button>
          ))}
        </section>
      </main>
      <BottomNav />
    </div>
  );
}
