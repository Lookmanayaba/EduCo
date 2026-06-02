import { useEffect, useState, type ReactNode } from 'react';
import {
  ANNOUNCEMENTS as DEFAULT_ANNOUNCEMENTS,
  HOMEWORK as DEFAULT_HOMEWORK,
  SUBJECTS as DEFAULT_SUBJECTS,
  USERS,
} from '../data/mockData';
import { AppContext } from './AppContextStore';
import type { ActivityItem } from './AppContextStore';
import type { Announcement, Homework, Role, Subject, User } from '../data/mockData';

const STORAGE_KEY = 'eduk.session.v1';
const UNREAD_KEY = 'eduk.unread.v1';
const SUBJECTS_KEY = 'eduk.subjects.v1';
const HOMEWORK_KEY = 'eduk.homework.v1';
const ANNOUNCEMENTS_KEY = 'eduk.announcements.v1';
const USER_KEY = 'eduk.user.v1';
const ACTIVITY_KEY = 'eduk.activity.v1';

function readJson<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  const raw = window.localStorage.getItem(key);
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function readRole(): Role | null {
  if (typeof window === 'undefined') return null;
  const storedRole = window.localStorage.getItem(STORAGE_KEY);
  return storedRole === 'parent' || storedRole === 'student' || storedRole === 'teacher' || storedRole === 'admin' ? storedRole : null;
}

function recomputeAverage(subject: Subject) {
  if (subject.grades.length === 0) return subject.average;
  const weighted = subject.grades.reduce((sum: number, grade) => sum + ((grade.value / grade.maxValue) * 20) * grade.coefficient, 0);
  const coeff = subject.grades.reduce((sum: number, grade) => sum + grade.coefficient, 0);
  return Math.round((weighted / coeff) * 10) / 10;
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<Role | null>(readRole);
  const [user, setUser] = useState<User | null>(() => {
    if (typeof window === 'undefined') return null;
    const stored = readJson<User | null>(USER_KEY, null);
    return stored ?? (readRole() ? USERS[readRole() as Role] : null);
  });
  const [unreadMessages, setUnreadMessages] = useState(() => {
    if (typeof window === 'undefined') return 2;
    const storedUnread = window.localStorage.getItem(UNREAD_KEY);
    const parsed = storedUnread ? Number(storedUnread) : 2;
    return Number.isFinite(parsed) ? parsed : 2;
  });
  const [subjects, setSubjects] = useState<Subject[]>(() => readJson(SUBJECTS_KEY, DEFAULT_SUBJECTS).map(subject => ({
    ...subject,
    average: recomputeAverage(subject),
  })));
  const [homework, setHomework] = useState<Homework[]>(() => readJson(HOMEWORK_KEY, DEFAULT_HOMEWORK));
  const [announcements, setAnnouncements] = useState<Announcement[]>(() => readJson(ANNOUNCEMENTS_KEY, DEFAULT_ANNOUNCEMENTS));
  const [activityLog, setActivityLog] = useState<ActivityItem[]>(() => readJson(ACTIVITY_KEY, []));

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (role) {
      window.localStorage.setItem(STORAGE_KEY, role);
      window.localStorage.setItem(UNREAD_KEY, String(unreadMessages));
      window.localStorage.setItem(USER_KEY, JSON.stringify(user ?? USERS[role]));
    } else {
      window.localStorage.removeItem(STORAGE_KEY);
    }
  }, [role, unreadMessages, user]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem(SUBJECTS_KEY, JSON.stringify(subjects));
  }, [subjects]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem(HOMEWORK_KEY, JSON.stringify(homework));
  }, [homework]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem(ANNOUNCEMENTS_KEY, JSON.stringify(announcements));
  }, [announcements]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem(ACTIVITY_KEY, JSON.stringify(activityLog));
  }, [activityLog]);

  const login = (selectedRole: Role) => {
    setRole(selectedRole);
    setUser(USERS[selectedRole]);
  };

  const logout = () => {
    setRole(null);
    setUser(null);
    setUnreadMessages(2);
  };

  const addHomework = (item: Homework) => {
    setHomework(prev => [item, ...prev]);
    setActivityLog(prev => [{ id: `act-${Date.now()}`, title: 'Devoir ajouté', detail: item.title, date: new Date().toISOString() }, ...prev].slice(0, 10));
  };

  const updateHomework = (id: string, patch: Partial<Homework>) => {
    setHomework(prev => prev.map(item => item.id === id ? { ...item, ...patch } : item));
    setActivityLog(prev => [{ id: `act-${Date.now()}`, title: 'Devoir modifié', detail: id, date: new Date().toISOString() }, ...prev].slice(0, 10));
  };

  const addAnnouncement = (item: Announcement) => {
    setAnnouncements(prev => [item, ...prev]);
    setActivityLog(prev => [{ id: `act-${Date.now()}`, title: 'Annonce publiée', detail: item.title, date: new Date().toISOString() }, ...prev].slice(0, 10));
  };

  const updateAnnouncement = (id: string, patch: Partial<Announcement>) => {
    setAnnouncements(prev => prev.map(item => item.id === id ? { ...item, ...patch } : item));
    setActivityLog(prev => [{ id: `act-${Date.now()}`, title: 'Annonce modifiée', detail: id, date: new Date().toISOString() }, ...prev].slice(0, 10));
  };

  const updateSubjectGrade = (subjectId: string, average: number, classAverage?: number) => {
    setSubjects(prev => prev.map(subject => subject.id === subjectId ? {
      ...subject,
      average,
      classAverage: classAverage ?? subject.classAverage,
    } : subject));
    setActivityLog(prev => [{ id: `act-${Date.now()}`, title: 'Moyenne mise à jour', detail: subjectId, date: new Date().toISOString() }, ...prev].slice(0, 10));
  };

  const updateUser = (patch: Partial<User>) => {
    setUser((prev: User | null) => prev ? { ...prev, ...patch } : prev);
    setActivityLog(prev => [{ id: `act-${Date.now()}`, title: 'Profil modifié', detail: 'Compte utilisateur', date: new Date().toISOString() }, ...prev].slice(0, 10));
  };

  return (
    <AppContext.Provider value={{
      role,
      user,
      login,
      logout,
      unreadMessages,
      setUnreadMessages,
      subjects,
      homework,
      announcements,
      addHomework,
      updateHomework,
      addAnnouncement,
      updateAnnouncement,
      updateSubjectGrade,
      updateUser,
      activityLog,
    }}>
      {children}
    </AppContext.Provider>
  );
}
