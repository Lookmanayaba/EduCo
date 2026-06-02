import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/useApp';
import Header from '../components/Header';
import BottomNav from '../components/BottomNav';
import {
  ABSENCES,
  ADMIN_STATS,
  TEACHER_STATS,
  DASHBOARD_SNAPSHOT,
} from '../data/mockData';

function gradeColor(avg: number) {
  if (avg >= 14) return 'var(--secondary)';
  if (avg >= 10) return 'var(--warning)';
  return 'var(--danger)';
}

function chartWidth(value: string) {
  if (value.endsWith('%')) return value;
  const numeric = Number(value.replace(',', '.'));
  if (!Number.isFinite(numeric)) return '40%';
  return `${Math.min(Math.round(numeric * 8), 100)}%`;
}

export default function Dashboard() {
  const { user, role, unreadMessages, subjects, homework, announcements } = useApp();
  const navigate = useNavigate();

  const generalAvg = Math.round((subjects.reduce((sum, item) => sum + item.average, 0) / subjects.length) * 10) / 10;
  const pendingHW = homework.filter(h => !h.done).length;
  const unjustifiedAbs = ABSENCES.filter(a => !a.justified).length;
  const urgentHW = homework.filter(h => h.urgent && !h.done);

  return (
    <div className="page">
      <Header title="Accueil" />
      <main className="page-content">
        <div className="welcome-banner">
          <div className="welcome-banner__text">
            <p className="welcome-banner__greeting">Bonjour 👋</p>
            <h2 className="welcome-banner__name">{user?.firstName} {user?.name}</h2>
            {role === 'parent' && <p className="welcome-banner__sub">Parent de {user?.childName}</p>}
            {role === 'student' && <p className="welcome-banner__sub">{user?.childClass} • {user?.school}</p>}
            {role === 'teacher' && <p className="welcome-banner__sub">{user?.subject} • {user?.school}</p>}
            {role === 'admin' && <p className="welcome-banner__sub">Direction • {user?.school}</p>}
          </div>
          <div className="welcome-banner__avatar">{user?.avatar}</div>
        </div>

        <section className="section">
          <div className="stats-grid-3">
            <div className="quick-stat" onClick={() => navigate('/grades')}>
              <span className="quick-stat__value" style={{ color: gradeColor(generalAvg) }}>{generalAvg}</span>
              <span className="quick-stat__label">Moyenne</span>
            </div>
            <div className="quick-stat" onClick={() => navigate('/homework')}>
              <span className="quick-stat__value" style={{ color: 'var(--warning)' }}>{pendingHW}</span>
              <span className="quick-stat__label">Devoirs</span>
            </div>
            <div className="quick-stat" onClick={() => navigate('/messages')}>
              <span className="quick-stat__value" style={{ color: 'var(--danger)' }}>{unreadMessages}</span>
              <span className="quick-stat__label">Messages</span>
            </div>
            <div className="quick-stat" onClick={() => navigate('/schedule')}>
              <span className="quick-stat__value" style={{ color: unjustifiedAbs > 0 ? 'var(--danger)' : 'var(--secondary)' }}>{unjustifiedAbs}</span>
              <span className="quick-stat__label">Absences NJ</span>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="section-header">
            <h3 className="section-title">Accès rapides</h3>
          </div>
          <div className="stats-grid-2">
            <div className="stat-card stat-card--blue" onClick={() => navigate('/schedule')}>
              <span className="stat-card__value">Planning</span>
              <span className="stat-card__label">Emploi du temps du jour</span>
            </div>
            <div className="stat-card stat-card--green" onClick={() => navigate('/messages')}>
              <span className="stat-card__value">Boîte</span>
              <span className="stat-card__label">Communications école-parent</span>
            </div>
            <div className="stat-card stat-card--purple" onClick={() => navigate('/grades')}>
              <span className="stat-card__value">Notes</span>
              <span className="stat-card__label">Bulletins et moyennes</span>
            </div>
            <div className="stat-card stat-card--orange" onClick={() => navigate('/homework')}>
              <span className="stat-card__value">Devoirs</span>
              <span className="stat-card__label">Exercices et remises</span>
            </div>
          </div>
          <button className="role-link-card role-link-card--purple" style={{ marginTop: 12 }} onClick={() => navigate('/create')}>
            <div>
              <p className="role-link-card__title">Créer rapidement</p>
              <p className="role-link-card__text">Notes, devoirs ou annonces dans un écran dédié.</p>
            </div>
            <span className="role-link-card__cta">Ouvrir</span>
          </button>
          <button className="role-link-card role-link-card--blue" style={{ marginTop: 10 }} onClick={() => navigate('/history')}>
            <div>
              <p className="role-link-card__title">Historique</p>
              <p className="role-link-card__text">Voir toutes les modifications récentes.</p>
            </div>
            <span className="role-link-card__cta">Ouvrir</span>
          </button>
        </section>

        <section className="section">
          <div className="section-header">
            <h3 className="section-title">Espaces par rôle</h3>
          </div>
          <div className="mini-stack">
            <button className="role-link-card role-link-card--blue" onClick={() => navigate('/space/parent/overview')}>
              <div>
                <p className="role-link-card__title">Parent</p>
                <p className="role-link-card__text">Suivi scolaire, absences, messages et bulletins.</p>
              </div>
              <span className="role-link-card__cta">Ouvrir</span>
            </button>
            <button className="role-link-card role-link-card--green" onClick={() => navigate('/space/student/overview')}>
              <div>
                <p className="role-link-card__title">Élève</p>
                <p className="role-link-card__text">Notes, devoirs, planning et documents.</p>
              </div>
              <span className="role-link-card__cta">Ouvrir</span>
            </button>
            <button className="role-link-card role-link-card--purple" onClick={() => navigate('/space/teacher/overview')}>
              <div>
                <p className="role-link-card__title">Enseignant</p>
                <p className="role-link-card__text">Classe, corrections, communications et rapports.</p>
              </div>
              <span className="role-link-card__cta">Ouvrir</span>
            </button>
            <button className="role-link-card role-link-card--orange" onClick={() => navigate('/space/admin/overview')}>
              <div>
                <p className="role-link-card__title">Administration</p>
                <p className="role-link-card__text">Statistiques globales, validations et annonces.</p>
              </div>
              <span className="role-link-card__cta">Ouvrir</span>
            </button>
          </div>
        </section>

        <section className="section">
          <div className="section-header">
            <h3 className="section-title">Indicateurs clés</h3>
            <span className="section-link">Mise à jour locale</span>
          </div>
          <div className="chart-card">
            <div className="chart-card__top">
              <div className="chart-ring">
                <div className="chart-ring__center">
                  <span className="chart-ring__value">{generalAvg}</span>
                  <span className="chart-ring__label">/20</span>
                </div>
              </div>
              <div className="chart-card__meta">
                <p className="chart-card__title">Performance globale</p>
                <p className="chart-card__text">Vue rapide des métriques principales de l’établissement.</p>
              </div>
            </div>
            <svg className="trend-chart" viewBox="0 0 320 120" aria-hidden="true">
              <path d="M0 88 C 40 72, 60 60, 80 64 S 120 92, 160 72 S 220 42, 260 58 S 300 86, 320 46" fill="none" stroke="#1a56db" strokeWidth="4" strokeLinecap="round"/>
              <path d="M0 110 H320" stroke="rgba(148,163,184,0.35)" strokeWidth="1"/>
            </svg>
            {DASHBOARD_SNAPSHOT.map(item => (
              <div key={item.label} className="chart-row">
                <div className="chart-row__head">
                  <span className="chart-row__label">{item.label}</span>
                  <span className={`chart-row__value chart-row__value--${item.tone}`}>{item.value}</span>
                </div>
                <div className="chart-row__bar">
                  <span className={`chart-row__fill chart-row__fill--${item.tone}`} style={{ width: chartWidth(item.value) }} />
                </div>
                <p className="chart-row__text">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        {role === 'admin' && (
          <>
            <section className="section">
              <h3 className="section-title">Vue d'ensemble</h3>
              <div className="stats-grid-2">
                <div className="stat-card stat-card--blue">
                  <span className="stat-card__value">{ADMIN_STATS.totalStudents}</span>
                  <span className="stat-card__label">Élèves</span>
                </div>
                <div className="stat-card stat-card--purple">
                  <span className="stat-card__value">{ADMIN_STATS.totalTeachers}</span>
                  <span className="stat-card__label">Enseignants</span>
                </div>
                <div className="stat-card stat-card--green">
                  <span className="stat-card__value">{ADMIN_STATS.presentToday}</span>
                  <span className="stat-card__label">Présents aujourd'hui</span>
                </div>
                <div className="stat-card stat-card--red">
                  <span className="stat-card__value">{ADMIN_STATS.absentToday}</span>
                  <span className="stat-card__label">Absents aujourd'hui</span>
                </div>
              </div>
              <div className="stats-grid-2" style={{marginTop: 12}}>
                <div className="stat-card stat-card--orange">
                  <span className="stat-card__value">{ADMIN_STATS.totalClasses}</span>
                  <span className="stat-card__label">Classes</span>
                </div>
                <div className="stat-card stat-card--blue">
                  <span className="stat-card__value">{ADMIN_STATS.averageGrade}/20</span>
                  <span className="stat-card__label">Moy. générale</span>
                </div>
              </div>
            </section>
            <section className="section">
              <h3 className="section-title">Annonces</h3>
              {announcements.map(a => (
                <div key={a.id} className={`announcement announcement--${a.type}`}>
                  <p className="announcement__title">{a.title}</p>
                  <p className="announcement__body">{a.body}</p>
                  <p className="announcement__meta">{a.author} • {a.date}</p>
                </div>
              ))}
            </section>
          </>
        )}

        {role === 'teacher' && (
          <>
            <section className="section">
              <h3 className="section-title">Ma classe – {TEACHER_STATS.class}</h3>
              <div className="stats-grid-2">
                <div className="stat-card stat-card--blue">
                  <span className="stat-card__value">{TEACHER_STATS.totalStudents}</span>
                  <span className="stat-card__label">Élèves</span>
                </div>
                <div className="stat-card stat-card--green">
                  <span className="stat-card__value">{TEACHER_STATS.classAverage}/20</span>
                  <span className="stat-card__label">Moyenne classe</span>
                </div>
                <div className="stat-card stat-card--red">
                  <span className="stat-card__value">{TEACHER_STATS.absentToday}</span>
                  <span className="stat-card__label">Absents auj.</span>
                </div>
                <div className="stat-card stat-card--orange">
                  <span className="stat-card__value">{TEACHER_STATS.pendingCorrections}</span>
                  <span className="stat-card__label">À corriger</span>
                </div>
              </div>
            </section>
            <section className="section">
              <h3 className="section-title">Annonces</h3>
              {announcements.map(a => (
                <div key={a.id} className={`announcement announcement--${a.type}`}>
                  <p className="announcement__title">{a.title}</p>
                  <p className="announcement__body">{a.body}</p>
                  <p className="announcement__meta">{a.author} • {a.date}</p>
                </div>
              ))}
            </section>
          </>
        )}

        {(role === 'parent' || role === 'student') && (
          <>
            <section className="section">
              <div className="section-header">
                <h3 className="section-title">Dernières notes</h3>
                <button className="section-link" onClick={() => navigate('/grades')}>Voir tout</button>
              </div>
              <div className="grades-list">
                {subjects.slice(0, 3).map(s => (
                  <div key={s.id} className="grade-row" onClick={() => navigate('/grades')}>
                    <div className="grade-row__dot" style={{ background: s.color }}/>
                    <div className="grade-row__info">
                      <span className="grade-row__subject">{s.name}</span>
                      <span className="grade-row__teacher">{s.teacher}</span>
                    </div>
                    <div className="grade-row__avg" style={{ color: gradeColor(s.average) }}>
                      <span className="grade-row__value">{s.average}</span>
                      <span className="grade-row__max">/20</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {urgentHW.length > 0 && (
              <section className="section">
                <div className="section-header">
                  <h3 className="section-title">Devoirs urgents</h3>
                  <button className="section-link" onClick={() => navigate('/homework')}>Voir tout</button>
                </div>
                {urgentHW.map(hw => (
                  <div key={hw.id} className="hw-card hw-card--urgent">
                    <div className="hw-card__dot" style={{ background: hw.subjectColor }}/>
                    <div className="hw-card__info">
                      <span className="hw-card__subject">{hw.subject}</span>
                      <span className="hw-card__title">{hw.title}</span>
                    </div>
                    <span className="hw-card__due">Pour le {new Date(hw.dueDate).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })}</span>
                  </div>
                ))}
              </section>
            )}

            <section className="section">
              <h3 className="section-title">Annonces</h3>
              {announcements.map(a => (
                <div key={a.id} className={`announcement announcement--${a.type}`}>
                  <p className="announcement__title">{a.title}</p>
                  <p className="announcement__body">{a.body}</p>
                  <p className="announcement__meta">{a.author} • {a.date}</p>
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
