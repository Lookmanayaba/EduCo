import { useMemo, type CSSProperties } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import BottomNav from '../components/BottomNav';
import { useApp } from '../context/useApp';
import {
  ANNOUNCEMENTS,
  ADMIN_STATS,
  ABSENCES,
  DASHBOARD_SNAPSHOT,
  HOMEWORK,
  MESSAGES,
  SCHOOL_PROFILE,
  SCHEDULE,
  SUBJECTS,
  TEACHER_STATS,
} from '../data/mockData';
import type { Role } from '../data/mockData';

const ROLE_META: Record<Role, {
  title: string;
  subtitle: string;
  accent: string;
  chips: string[];
}> = {
  parent: {
    title: 'Espace Parent',
    subtitle: 'Suivi en temps réel de la scolarité, des absences et des messages.',
    accent: '#1a56db',
    chips: ['Notes', 'Absences', 'Messages'],
  },
  student: {
    title: 'Espace Élève',
    subtitle: 'Tes notes, devoirs, emploi du temps et documents utiles au même endroit.',
    accent: '#0e9f6e',
    chips: ['Notes', 'Devoirs', 'Planning'],
  },
  teacher: {
    title: 'Espace Enseignant',
    subtitle: 'Gère tes classes, les notes, les devoirs et les échanges avec les parents.',
    accent: '#7c3aed',
    chips: ['Classe', 'Corrections', 'Messages'],
  },
  admin: {
    title: 'Espace Administration',
    subtitle: 'Pilotage de l’établissement, statistiques, validation et annonces globales.',
    accent: '#f59e0b',
    chips: ['Direction', 'Statistiques', 'Pilotage'],
  },
};

export default function RoleDashboard() {
  const { role, user } = useApp();
  const navigate = useNavigate();

  const meta = role ? ROLE_META[role] : ROLE_META.parent;
  const gradeAvg = useMemo(() => SUBJECTS.reduce((acc, subject) => acc + subject.average, 0) / SUBJECTS.length, []);
  const unread = MESSAGES.filter(message => !message.read).length;
  const pendingHomeworks = HOMEWORK.filter(homework => !homework.done).length;
  const activeAbsences = ABSENCES.filter(absence => !absence.justified).length;

  if (!role) return null;

  return (
    <div className="page">
      <Header title={meta.title} />
      <main className="page-content">
        <div className="page-intro">
          <p className="page-intro__eyebrow">{meta.title}</p>
          <h2 className="page-intro__title">{user?.firstName} {user?.name}</h2>
          <p className="page-intro__text">{meta.subtitle}</p>
        </div>

        <div className="role-hero" style={{ '--role-accent': meta.accent } as CSSProperties}>
          <div>
            <p className="role-hero__label">{SCHOOL_PROFILE.name}</p>
            <h3 className="role-hero__title">{meta.chips.join(' · ')}</h3>
            <p className="role-hero__meta">{SCHOOL_PROFILE.academicYear} · {SCHOOL_PROFILE.term}</p>
          </div>
          <div className="role-hero__avatar">{user?.avatar}</div>
        </div>

        <section className="section">
          <div className="stats-grid-2">
            {DASHBOARD_SNAPSHOT.map(snapshot => (
              <div key={snapshot.label} className={`stat-card stat-card--${snapshot.tone} role-stat-card`}>
                <span className="stat-card__value">{snapshot.value}</span>
                <span className="stat-card__label">{snapshot.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="section">
          <div className="stats-grid-3">
            <div className="stat-card" onClick={() => navigate('/grades')}>
              <span className="stat-card__value">{gradeAvg.toFixed(1)}</span>
              <span className="stat-card__label">Moyenne globale</span>
            </div>
            <div className="stat-card" onClick={() => navigate('/messages')}>
              <span className="stat-card__value">{unread}</span>
              <span className="stat-card__label">Messages</span>
            </div>
            <div className="stat-card" onClick={() => navigate('/homework')}>
              <span className="stat-card__value">{pendingHomeworks}</span>
              <span className="stat-card__label">Devoirs actifs</span>
            </div>
          </div>
        </section>

        {role === 'parent' && (
          <>
            <section className="section">
              <h3 className="section-title">Résumé enfant</h3>
              <div className="mini-card">
                <p className="mini-card__title">{user?.childName}</p>
                <p className="mini-card__text">{user?.childClass} · présence suivie · bulletins trimestriels</p>
              </div>
            </section>
            <section className="section">
              <h3 className="section-title">Vigilance</h3>
              <div className="mini-card mini-card--soft">
                <p className="mini-card__title">{activeAbsences} absence(s) non justifiée(s)</p>
                <p className="mini-card__text">Retrouve les détails dans l’espace planning et absences.</p>
              </div>
            </section>
            <section className="section">
              <h3 className="section-title">Alertes récentes</h3>
              <div className="mini-stack">
                {ANNOUNCEMENTS.slice(0, 2).map(item => (
                  <div key={item.id} className="mini-card mini-card--soft">
                    <p className="mini-card__title">{item.title}</p>
                    <p className="mini-card__text">{item.body}</p>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}

        {role === 'student' && (
          <>
            <section className="section">
              <h3 className="section-title">Mes matières</h3>
              <div className="mini-stack">
                {SUBJECTS.slice(0, 4).map(subject => (
                  <div key={subject.id} className="mini-card mini-card--soft">
                    <div className="mini-card__row">
                      <span className="mini-card__dot" style={{ background: subject.color }} />
                      <p className="mini-card__title">{subject.name}</p>
                    </div>
                    <p className="mini-card__text">{subject.teacher} · moyenne {subject.average}/20</p>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}

        {role === 'teacher' && (
          <>
            <section className="section">
              <h3 className="section-title">Classe suivie</h3>
              <div className="mini-card">
                <p className="mini-card__title">{TEACHER_STATS.class}</p>
                <p className="mini-card__text">{TEACHER_STATS.totalStudents} élèves · {TEACHER_STATS.pendingCorrections} corrections · {TEACHER_STATS.absentToday} absents</p>
              </div>
            </section>
            <section className="section">
              <h3 className="section-title">À faire aujourd'hui</h3>
              <div className="mini-stack">
                <div className="mini-card mini-card--soft"><p className="mini-card__title">Saisir les notes</p><p className="mini-card__text">Valider les évaluations du jour</p></div>
                <div className="mini-card mini-card--soft"><p className="mini-card__title">Publier un devoir</p><p className="mini-card__text">Créer une nouvelle consigne pour la classe</p></div>
              </div>
            </section>
          </>
        )}

        {role === 'admin' && (
          <>
            <section className="section">
              <h3 className="section-title">Pilotage global</h3>
              <div className="stats-grid-2">
                <div className="stat-card stat-card--blue"><span className="stat-card__value">{ADMIN_STATS.totalStudents}</span><span className="stat-card__label">Élèves</span></div>
                <div className="stat-card stat-card--purple"><span className="stat-card__value">{ADMIN_STATS.totalTeachers}</span><span className="stat-card__label">Enseignants</span></div>
                <div className="stat-card stat-card--green"><span className="stat-card__value">{ADMIN_STATS.presentToday}</span><span className="stat-card__label">Présents</span></div>
                <div className="stat-card stat-card--red"><span className="stat-card__value">{ADMIN_STATS.absentToday}</span><span className="stat-card__label">Absents</span></div>
              </div>
            </section>
            <section className="section">
              <h3 className="section-title">Alertes établissement</h3>
              <div className="mini-card mini-card--soft">
                <p className="mini-card__title">{activeAbsences} absences à traiter</p>
                <p className="mini-card__text">Les retards et absences non justifiés remontent dans les tableaux de bord.</p>
              </div>
            </section>
          </>
        )}

        <section className="section">
          <div className="section-header">
            <h3 className="section-title">Agenda</h3>
            <button className="section-link" onClick={() => navigate('/schedule')}>Ouvrir</button>
          </div>
          <div className="mini-stack">
            {SCHEDULE.slice(0, 3).map(slot => (
              <div key={slot.id} className="mini-card mini-card--timeline">
                <p className="mini-card__title">{slot.startTime} - {slot.endTime} · {slot.subject}</p>
                <p className="mini-card__text">{slot.teacher} · {slot.room}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <BottomNav />
    </div>
  );
}
