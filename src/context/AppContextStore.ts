import { createContext } from 'react';
import type { Announcement, Homework, Role, Subject, User } from '../data/mockData';

export interface ActivityItem {
  id: string;
  title: string;
  detail: string;
  date: string;
}

export interface AppContextType {
  role: Role | null;
  user: User | null;
  login: (role: Role) => void;
  logout: () => void;
  unreadMessages: number;
  setUnreadMessages: (n: number) => void;
  subjects: Subject[];
  homework: Homework[];
  announcements: Announcement[];
  addHomework: (homework: Homework) => void;
  updateHomework: (id: string, patch: Partial<Homework>) => void;
  addAnnouncement: (announcement: Announcement) => void;
  updateAnnouncement: (id: string, patch: Partial<Announcement>) => void;
  updateSubjectGrade: (subjectId: string, average: number, classAverage?: number) => void;
  updateUser: (patch: Partial<User>) => void;
  activityLog: ActivityItem[];
}

export const AppContext = createContext<AppContextType | null>(null);
