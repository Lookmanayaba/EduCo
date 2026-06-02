import { Link, useParams, useNavigate } from 'react-router-dom';
import { useMemo, useState } from 'react';
import Header from '../components/Header';
import BottomNav from '../components/BottomNav';
import { useApp } from '../context/useApp';
import {
  ABSENCES,
  ADMIN_STATS,
  SCHEDULE,
  TEACHER_STATS,
  USERS,
} from '../data/mockData';
import type { Role } from '../data/mockData';

type TabKey = 'overview' | 'notes' | 'attendance' | 'homework' | 'messages' | 'schedule' | 'reports';

const TAB_LABELS: Record<TabKey, string> = {
  overview: 'Vue d’ensemble',
  notes: 'Notes',
  attendance: 'Présences',
  homework: 'Devoirs',
  messages: 'Messages',
  schedule: 'Planning',
  reports: 'Rapports',
};

const ROLE_TABS: Record<Role, TabKey[]> = {
  parent: ['overview', 'notes', 'attendance', 'homework', 'messages', 'schedule'],
  student: ['overview', 'notes', 'homework', 'schedule'],
  teacher: ['overview', 'notes', 'attendance', 'homework', 'messages', 'reports'],
  admin: ['overview', 'notes', 'attendance', 'messages', 'reports'],
};

export default function RoleSubPage() {
  const { role, tab } = useParams<{ role: Role; tab: TabKey }>();
  const navigate = useNavigate();
  const {
    user,
    subjects,
    homework,
    announcements,
    addHomework,
    updateHomework,
    addAnnouncement,
    updateAnnouncement,
    updateSubjectGrade,
  } = useApp();

  const currentRole = role && ['parent', 'student', 'teacher', 'admin'].includes(role) ? role : 'parent';
  const tabs = ROLE_TABS[currentRole];
  const currentTab = tab && tabs.includes(tab as TabKey) ? tab as TabKey : 'overview';
  const displayUser = user ?? USERS[currentRole];
  const [alerts, setAlerts] = useState({
    attendance: true,
    reports: true,
  });
  const [composer, setComposer] = useState({
    subjectId: subjects[0]?.id ?? '',
    title: '',
    average: '12',
    homeworkTitle: '',
    homeworkDueDate: '',
    announcementTitle: '',
    announcementBody: '',
  });

  const summaryCounts = useMemo(() => ({
    notes: subjects.length,
    attendance: ABSENCES.length,
    homework: homework.length,
    messages: 0,
    announcements: announcements.length,
  }), [announcements.length, homework.length, subjects.length]);

  const renderContent = () => {
    if (currentTab === 'overview') {
      return (
        <div className="mini-stack">
          <div className="mini-card">
            <p className="mini-card__title">{displayUser.firstName} {displayUser.name}</p>
            <p className="mini-card__text">{displayUser.school} · {currentRole}</p>
          </div>
          <div className="mini-card mini-card--soft">
            <p className="mini-card__title">Accès rapides</p>
            <p className="mini-card__text">Utilise les onglets ci-dessous pour parcourir les sous-pages de l’espace.</p>
          </div>
        </div>
      );
    }

    if (currentTab === 'notes') {
      return (
        <div className="mini-stack">
          <div className="mini-card mini-card--soft">
            <p className="mini-card__title">Modifier une moyenne</p>
            <div className="form-grid">
              <input className="text-input" value={composer.average} onChange={(e) => setComposer(prev => ({ ...prev, average: e.target.value }))} placeholder="Nouvelle moyenne" />
              <select className="text-input" value={composer.subjectId} onChange={(e) => setComposer(prev => ({ ...prev, subjectId: e.target.value }))}>
                {subjects.map(subject => <option key={subject.id} value={subject.id}>{subject.name}</option>)}
              </select>
            </div>
            <button className="login-btn" style={{ marginTop: 12 }} onClick={() => updateSubjectGrade(composer.subjectId, Number(composer.average || 0))}>
              Enregistrer
            </button>
          </div>
          {subjects.slice(0, 4).map(subject => (
            <div key={subject.id} className="mini-card mini-card--soft">
              <p className="mini-card__title">{subject.name}</p>
              <p className="mini-card__text">{subject.teacher} · {subject.average}/20 · classe {subject.classAverage}/20</p>
            </div>
          ))}
        </div>
      );
    }

    if (currentTab === 'attendance') {
      return (
        <div className="mini-stack">
          {ABSENCES.map(absence => (
            <div key={absence.id} className="mini-card mini-card--soft">
              <p className="mini-card__title">{absence.subject}</p>
              <p className="mini-card__text">{absence.type === 'retard' ? 'Retard' : 'Absence'} · {absence.justified ? 'Justifiée' : 'Non justifiée'} · {absence.date}</p>
            </div>
          ))}
        </div>
      );
    }

    if (currentTab === 'homework') {
      return (
        <div className="mini-stack">
          <div className="mini-card mini-card--soft">
            <p className="mini-card__title">Créer un devoir</p>
            <div className="form-grid">
              <input className="text-input" value={composer.homeworkTitle} onChange={(e) => setComposer(prev => ({ ...prev, homeworkTitle: e.target.value }))} placeholder="Titre du devoir" />
              <input className="text-input" value={composer.homeworkDueDate} onChange={(e) => setComposer(prev => ({ ...prev, homeworkDueDate: e.target.value }))} placeholder="Date limite YYYY-MM-DD" />
            </div>
            <button
              className="login-btn"
              style={{ marginTop: 12 }}
              onClick={() => {
                if (!composer.homeworkTitle || !composer.homeworkDueDate) return;
                addHomework({
                  id: `hw-${Date.now()}`,
                  subject: subjects[0]?.name ?? 'Général',
                  subjectColor: subjects[0]?.color ?? '#1a56db',
                  title: composer.homeworkTitle,
                  description: 'Devoir créé depuis l’espace EduConnect.',
                  dueDate: composer.homeworkDueDate,
                  done: false,
                  urgent: false,
                  type: 'devoir',
                });
                setComposer(prev => ({ ...prev, homeworkTitle: '', homeworkDueDate: '' }));
              }}
            >
              Ajouter
            </button>
          </div>
          {homework.map(item => (
            <button
              key={item.id}
              className="mini-card mini-card--soft mini-action-card"
              onClick={() => updateHomework(item.id, { done: !item.done })}
            >
              <div>
                <p className="mini-card__title">{item.subject}</p>
                <p className="mini-card__text">{item.title} · échéance {item.dueDate}</p>
              </div>
              <span className={`setting-toggle${item.done ? ' on' : ''}`} />
            </button>
          ))}
        </div>
      );
    }

    if (currentTab === 'messages') {
      return (
        <div className="mini-stack">
          <div className="mini-card mini-card--soft">
            <p className="mini-card__title">Nouvelle annonce</p>
            <div className="form-grid">
              <input className="text-input" value={composer.announcementTitle} onChange={(e) => setComposer(prev => ({ ...prev, announcementTitle: e.target.value }))} placeholder="Titre" />
              <textarea className="text-input" rows={3} value={composer.announcementBody} onChange={(e) => setComposer(prev => ({ ...prev, announcementBody: e.target.value }))} placeholder="Contenu" />
            </div>
            <button
              className="login-btn"
              style={{ marginTop: 12 }}
              onClick={() => {
                if (!composer.announcementTitle || !composer.announcementBody) return;
                addAnnouncement({
                  id: `an-${Date.now()}`,
                  title: composer.announcementTitle,
                  body: composer.announcementBody,
                  date: new Date().toISOString().slice(0, 10),
                  author: currentRole === 'teacher' ? 'Enseignant' : 'Administration',
                  type: 'info',
                });
                setComposer(prev => ({ ...prev, announcementTitle: '', announcementBody: '' }));
              }}
            >
              Publier
            </button>
          </div>
          {announcements.map(message => (
            <button
              key={message.id}
              className="mini-card mini-card--soft mini-action-card"
              onClick={() => updateAnnouncement(message.id, { body: `${message.body}\n\n[Mise à jour locale]` })}
            >
              <div>
                <p className="mini-card__title">{message.title}</p>
                <p className="mini-card__text">{message.author} · {message.date}</p>
              </div>
              <span className="setting-toggle on" />
            </button>
          ))}
        </div>
      );
    }

    if (currentTab === 'schedule') {
      return (
        <div className="mini-stack">
          {SCHEDULE.slice(0, 5).map(slot => (
            <div key={slot.id} className="mini-card mini-card--timeline">
              <p className="mini-card__title">{slot.startTime} - {slot.endTime} · {slot.subject}</p>
              <p className="mini-card__text">{slot.teacher} · {slot.room}</p>
            </div>
          ))}
        </div>
      );
    }

    if (currentTab === 'reports') {
      return (
        <div className="mini-stack">
          <div className="mini-card mini-card--soft">
            <p className="mini-card__title">Rapport hebdomadaire</p>
            <p className="mini-card__text">Synthèse des actions à mener et des points de suivi prioritaires.</p>
          </div>
          <button className="mini-card mini-card--soft mini-action-card" onClick={() => setAlerts(prev => ({ ...prev, attendance: !prev.attendance }))}>
            <div>
              <p className="mini-card__title">Alerte présences</p>
              <p className="mini-card__text">Basculer l’alerte de suivi des absences et retards.</p>
            </div>
            <span className={`setting-toggle${alerts.attendance ? ' on' : ''}`} />
          </button>
          <button className="mini-card mini-card--soft mini-action-card" onClick={() => setAlerts(prev => ({ ...prev, reports: !prev.reports }))}>
            <div>
              <p className="mini-card__title">Rapports automatiques</p>
              <p className="mini-card__text">Activer ou désactiver l’envoi des synthèses hebdomadaires.</p>
            </div>
            <span className={`setting-toggle${alerts.reports ? ' on' : ''}`} />
          </button>
          {currentRole === 'teacher' && (
            <div className="mini-card mini-card--soft">
              <p className="mini-card__title">{TEACHER_STATS.class}</p>
              <p className="mini-card__text">{TEACHER_STATS.totalStudents} élèves · {TEACHER_STATS.pendingCorrections} corrections · {TEACHER_STATS.absentToday} absents</p>
            </div>
          )}
          {currentRole === 'admin' && (
            <div className="mini-card mini-card--soft">
              <p className="mini-card__title">{ADMIN_STATS.totalStudents} élèves suivis</p>
              <p className="mini-card__text">{ADMIN_STATS.totalTeachers} enseignants · {ADMIN_STATS.totalClasses} classes · taux de réussite {ADMIN_STATS.passingRate}%</p>
            </div>
          )}
        </div>
      );
    }

    return null;
  };

  return (
    <div className="page">
      <Header title={TAB_LABELS[currentTab]} showBack />
      <main className="page-content">
        <div className="page-intro">
          <p className="page-intro__eyebrow">Espace {currentRole}</p>
          <h2 className="page-intro__title">{TAB_LABELS[currentTab]}</h2>
          <p className="page-intro__text">{displayUser.school} · {summaryCounts.notes} matières · {summaryCounts.homework} devoirs · {summaryCounts.announcements} annonces</p>
        </div>

        <div className="filter-tabs">
          {tabs.map((item) => (
            <Link
              key={item}
              className={`filter-tab${currentTab === item ? ' active' : ''}`}
              to={`/space/${currentRole}/${item}`}
            >
              {TAB_LABELS[item]}
            </Link>
          ))}
        </div>

        {renderContent()}

        <section className="section">
          <button className="role-link-card role-link-card--blue" onClick={() => navigate('/dashboard')}>
            <div>
              <p className="role-link-card__title">Retour au tableau de bord</p>
              <p className="role-link-card__text">Revenir à la vue d’ensemble.</p>
            </div>
            <span className="role-link-card__cta">Accueil</span>
          </button>
        </section>
      </main>
      <BottomNav />
    </div>
  );
}
