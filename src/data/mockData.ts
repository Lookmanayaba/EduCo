export type Role = 'parent' | 'student' | 'teacher' | 'admin';

export interface User {
  id: string;
  name: string;
  firstName: string;
  role: Role;
  email: string;
  phone?: string;
  avatar: string;
  childName?: string;
  childClass?: string;
  subject?: string;
  school?: string;
}

export interface Grade {
  id: string;
  subject: string;
  subjectColor: string;
  value: number;
  maxValue: number;
  date: string;
  teacher: string;
  coefficient: number;
  comment?: string;
  type: string;
}

export interface Subject {
  id: string;
  name: string;
  teacher: string;
  color: string;
  icon: string;
  average: number;
  classAverage: number;
  grades: Grade[];
  coefficient: number;
}

export interface Absence {
  id: string;
  date: string;
  startTime: string;
  endTime: string;
  subject: string;
  justified: boolean;
  type: 'absence' | 'retard';
  justification?: string;
}

export interface Homework {
  id: string;
  subject: string;
  subjectColor: string;
  title: string;
  description: string;
  dueDate: string;
  done: boolean;
  urgent: boolean;
  type: 'devoir' | 'exercice' | 'lecture' | 'revision';
}

export interface Message {
  id: string;
  from: string;
  fromRole: string;
  subject: string;
  preview: string;
  body: string;
  date: string;
  read: boolean;
  initials: string;
  avatarColor: string;
}

export interface ScheduleSlot {
  id: string;
  day: number;
  startTime: string;
  endTime: string;
  subject: string;
  teacher: string;
  room: string;
  color: string;
}

export interface Announcement {
  id: string;
  title: string;
  body: string;
  date: string;
  author: string;
  type: 'info' | 'warning' | 'event';
}

export interface SchoolProfile {
  name: string;
  academicYear: string;
  term: string;
  motto: string;
  address: string;
  contact: string;
}

export interface DashboardSnapshot {
  label: string;
  value: string;
  tone: 'blue' | 'green' | 'purple' | 'orange' | 'red';
  description: string;
}

// ── USERS ──────────────────────────────────────────────────────────────────
export const USERS: Record<Role, User> = {
  parent: {
    id: 'p1', name: 'Diallo', firstName: 'Amadou', role: 'parent',
    email: 'amadou.diallo@email.com', phone: '+225 07 12 34 56',
    avatar: 'AD', childName: 'Fatoumata Diallo', childClass: '3ème A',
    school: 'Lycée Moderne de Cocody',
  },
  student: {
    id: 's1', name: 'Diallo', firstName: 'Fatoumata', role: 'student',
    email: 'fatoumata.diallo@edu.ci', phone: '+225 07 98 76 54',
    avatar: 'FD', childClass: '3ème A',
    school: 'Lycée Moderne de Cocody',
  },
  teacher: {
    id: 't1', name: 'Koné', firstName: 'Mamadou', role: 'teacher',
    email: 'mamadou.kone@edu.ci', phone: '+225 05 44 22 11',
    avatar: 'MK', subject: 'Mathématiques',
    school: 'Lycée Moderne de Cocody',
  },
  admin: {
    id: 'a1', name: 'Touré', firstName: 'Aminata', role: 'admin',
    email: 'direction@lycee-cocody.ci', phone: '+225 27 22 44 55',
    avatar: 'AT',
    school: 'Lycée Moderne de Cocody',
  },
};

export const SCHOOL_PROFILE: SchoolProfile = {
  name: 'Lycée Moderne de Cocody',
  academicYear: '2023-2024',
  term: '3ème Trimestre',
  motto: 'Suivre, comprendre et réussir ensemble',
  address: 'Abidjan, Côte d’Ivoire',
  contact: '+225 27 22 44 55',
};

export const DASHBOARD_SNAPSHOT: DashboardSnapshot[] = [
  { label: 'Présence', value: '93%', tone: 'green', description: 'Taux de présence moyen cette semaine' },
  { label: 'Moyenne', value: '12.4', tone: 'blue', description: 'Moyenne générale de l’établissement' },
  { label: 'Messages', value: '12', tone: 'purple', description: 'Échanges non lus à traiter' },
  { label: 'Alertes', value: '3', tone: 'orange', description: 'Points de vigilance prioritaires' },
];

// ── SUBJECTS & GRADES ─────────────────────────────────────────────────────
export const SUBJECTS: Subject[] = [
  {
    id: 'math', name: 'Mathématiques', teacher: 'M. Koné', color: '#1a56db',
    icon: '📐', average: 14.5, classAverage: 11.2, coefficient: 4,
    grades: [
      { id: 'g1', subject: 'Mathématiques', subjectColor: '#1a56db', value: 16, maxValue: 20, date: '2024-05-20', teacher: 'M. Koné', coefficient: 4, type: 'Composition', comment: 'Très bon travail, continuez ainsi !' },
      { id: 'g2', subject: 'Mathématiques', subjectColor: '#1a56db', value: 13, maxValue: 20, date: '2024-05-05', teacher: 'M. Koné', coefficient: 2, type: 'Interrogation', comment: 'Peut mieux faire sur les fractions' },
      { id: 'g3', subject: 'Mathématiques', subjectColor: '#1a56db', value: 15, maxValue: 20, date: '2024-04-18', teacher: 'M. Koné', coefficient: 3, type: 'Devoir surveillé' },
    ],
  },
  {
    id: 'fr', name: 'Français', teacher: 'Mme Coulibaly', color: '#e02424',
    icon: '📝', average: 12.0, classAverage: 10.5, coefficient: 4,
    grades: [
      { id: 'g4', subject: 'Français', subjectColor: '#e02424', value: 13, maxValue: 20, date: '2024-05-18', teacher: 'Mme Coulibaly', coefficient: 4, type: 'Composition', comment: 'Expression écrite à améliorer' },
      { id: 'g5', subject: 'Français', subjectColor: '#e02424', value: 11, maxValue: 20, date: '2024-05-02', teacher: 'Mme Coulibaly', coefficient: 2, type: 'Interrogation' },
      { id: 'g6', subject: 'Français', subjectColor: '#e02424', value: 12, maxValue: 20, date: '2024-04-10', teacher: 'Mme Coulibaly', coefficient: 3, type: 'Devoir surveillé' },
    ],
  },
  {
    id: 'svt', name: 'SVT', teacher: 'M. Bamba', color: '#0e9f6e',
    icon: '🌱', average: 15.5, classAverage: 12.8, coefficient: 3,
    grades: [
      { id: 'g7', subject: 'SVT', subjectColor: '#0e9f6e', value: 17, maxValue: 20, date: '2024-05-22', teacher: 'M. Bamba', coefficient: 3, type: 'Composition', comment: 'Excellent !' },
      { id: 'g8', subject: 'SVT', subjectColor: '#0e9f6e', value: 14, maxValue: 20, date: '2024-04-25', teacher: 'M. Bamba', coefficient: 2, type: 'Interrogation' },
    ],
  },
  {
    id: 'hist', name: 'Histoire-Géo', teacher: 'Mme Traoré', color: '#e3a008',
    icon: '🌍', average: 11.5, classAverage: 10.9, coefficient: 3,
    grades: [
      { id: 'g9', subject: 'Histoire-Géo', subjectColor: '#e3a008', value: 12, maxValue: 20, date: '2024-05-15', teacher: 'Mme Traoré', coefficient: 3, type: 'Composition' },
      { id: 'g10', subject: 'Histoire-Géo', subjectColor: '#e3a008', value: 11, maxValue: 20, date: '2024-04-20', teacher: 'Mme Traoré', coefficient: 2, type: 'Devoir surveillé' },
    ],
  },
  {
    id: 'pc', name: 'Physique-Chimie', teacher: 'M. Ouattara', color: '#7e3af2',
    icon: '⚗️', average: 13.0, classAverage: 11.7, coefficient: 3,
    grades: [
      { id: 'g11', subject: 'Physique-Chimie', subjectColor: '#7e3af2', value: 14, maxValue: 20, date: '2024-05-10', teacher: 'M. Ouattara', coefficient: 3, type: 'Composition' },
      { id: 'g12', subject: 'Physique-Chimie', subjectColor: '#7e3af2', value: 12, maxValue: 20, date: '2024-04-15', teacher: 'M. Ouattara', coefficient: 2, type: 'Interrogation' },
    ],
  },
  {
    id: 'ang', name: 'Anglais', teacher: 'M. Yao', color: '#ff6b35',
    icon: '🇬🇧', average: 16.0, classAverage: 13.4, coefficient: 2,
    grades: [
      { id: 'g13', subject: 'Anglais', subjectColor: '#ff6b35', value: 17, maxValue: 20, date: '2024-05-08', teacher: 'M. Yao', coefficient: 2, type: 'Composition', comment: 'Excellent niveau oral !' },
      { id: 'g14', subject: 'Anglais', subjectColor: '#ff6b35', value: 15, maxValue: 20, date: '2024-04-12', teacher: 'M. Yao', coefficient: 2, type: 'Devoir surveillé' },
    ],
  },
];

// Moyenne générale calculée
export const getGeneralAverage = (): number => {
  let totalPoints = 0;
  let totalCoeff = 0;
  SUBJECTS.forEach(s => {
    totalPoints += s.average * s.coefficient;
    totalCoeff += s.coefficient;
  });
  return Math.round((totalPoints / totalCoeff) * 10) / 10;
};

// ── ABSENCES ──────────────────────────────────────────────────────────────
export const ABSENCES: Absence[] = [
  { id: 'ab1', date: '2024-05-28', startTime: '08:00', endTime: '10:00', subject: 'Mathématiques', justified: false, type: 'absence' },
  { id: 'ab2', date: '2024-05-20', startTime: '10:00', endTime: '10:15', subject: 'Français', justified: true, type: 'retard', justification: 'Problème de transport' },
  { id: 'ab3', date: '2024-05-14', startTime: '08:00', endTime: '18:00', subject: 'Toutes matières', justified: true, type: 'absence', justification: 'Maladie (certificat médical)' },
  { id: 'ab4', date: '2024-04-30', startTime: '14:00', endTime: '16:00', subject: 'SVT', justified: false, type: 'absence' },
  { id: 'ab5', date: '2024-04-22', startTime: '08:00', endTime: '08:20', subject: 'Histoire-Géo', justified: true, type: 'retard', justification: 'Embouteillages' },
];

// ── HOMEWORK ──────────────────────────────────────────────────────────────
export const HOMEWORK: Homework[] = [
  { id: 'hw1', subject: 'Mathématiques', subjectColor: '#1a56db', title: 'Exercices sur les fonctions', description: 'Faire les exercices 12, 13 et 14 page 87 du manuel. Montrer toutes les étapes de calcul.', dueDate: '2024-06-03', done: false, urgent: true, type: 'exercice' },
  { id: 'hw2', subject: 'Français', subjectColor: '#e02424', title: 'Dissertation : Le roman réaliste', description: 'Rédiger une dissertation de 500 mots sur les caractéristiques du roman réaliste en s\'appuyant sur les œuvres étudiées.', dueDate: '2024-06-05', done: false, urgent: false, type: 'devoir' },
  { id: 'hw3', subject: 'SVT', subjectColor: '#0e9f6e', title: 'Chapitre 5 : La photosynthèse', description: 'Relire le chapitre 5 et répondre aux questions de révision en fin de chapitre.', dueDate: '2024-06-04', done: true, urgent: false, type: 'revision' },
  { id: 'hw4', subject: 'Histoire-Géo', subjectColor: '#e3a008', title: 'Carte de l\'Afrique francophone', description: 'Compléter la carte muette avec les pays francophones d\'Afrique et leurs capitales.', dueDate: '2024-06-06', done: false, urgent: false, type: 'exercice' },
  { id: 'hw5', subject: 'Physique-Chimie', subjectColor: '#7e3af2', title: 'Loi d\'Ohm – Compte rendu TP', description: 'Rédiger le compte rendu du TP sur la loi d\'Ohm avec les mesures effectuées et les conclusions.', dueDate: '2024-06-07', done: false, urgent: false, type: 'devoir' },
  { id: 'hw6', subject: 'Anglais', subjectColor: '#ff6b35', title: 'Reading comprehension p.64', description: 'Read the text "The Future of Education" and answer the comprehension questions. Write 5 new vocabulary words.', dueDate: '2024-06-03', done: true, urgent: true, type: 'lecture' },
];

// ── MESSAGES ──────────────────────────────────────────────────────────────
export const MESSAGES: Message[] = [
  { id: 'm1', from: 'M. Koné', fromRole: 'Professeur de Mathématiques', subject: 'Résultats de la composition de Mai', preview: 'Bonjour, je vous informe que les résultats...', body: 'Bonjour,\n\nJe vous informe que les résultats de la composition de Mathématiques du mois de Mai sont disponibles.\n\nFatoumata a obtenu une très bonne note de 16/20. Ses efforts sont visibles et je l\'encourage à continuer dans cette voie.\n\nCordialement,\nM. Mamadou Koné\nProfesseur de Mathématiques', date: '2024-05-28 09:15', read: false, initials: 'MK', avatarColor: '#1a56db' },
  { id: 'm2', from: 'Direction', fromRole: 'Administration', subject: 'Réunion parents-enseignants – 15 juin', preview: 'Nous avons le plaisir de vous convier...', body: 'Chers parents,\n\nNous avons le plaisir de vous convier à la réunion parents-enseignants qui se tiendra le samedi 15 juin 2024 de 9h à 12h dans l\'enceinte de l\'établissement.\n\nVotre présence est vivement souhaitée.\n\nCordialement,\nL\'Administration', date: '2024-05-26 14:30', read: false, initials: 'AD', avatarColor: '#7e3af2' },
  { id: 'm3', from: 'Mme Coulibaly', fromRole: 'Professeur de Français', subject: 'Rattrapage de cours – Mardi 4 juin', preview: 'Suite à mon absence du lundi 27 mai...', body: 'Bonjour,\n\nSuite à mon absence du lundi 27 mai, un cours de rattrapage est organisé le mardi 4 juin de 16h à 18h en salle 12.\n\nMerci de votre compréhension.\n\nMme Coulibaly', date: '2024-05-25 11:00', read: true, initials: 'MC', avatarColor: '#e02424' },
  { id: 'm4', from: 'M. Bamba', fromRole: 'Professeur de SVT', subject: 'Sortie pédagogique – Jardin botanique', preview: 'Dans le cadre du programme de SVT...', body: 'Bonjour à tous,\n\nDans le cadre du programme de SVT, une sortie pédagogique au Jardin Botanique de Bingerville est prévue le vendredi 7 juin.\n\nLes élèves devront apporter leur carnet de notes et une bouteille d\'eau.\n\nM. Bamba', date: '2024-05-22 08:45', read: true, initials: 'MB', avatarColor: '#0e9f6e' },
  { id: 'm5', from: 'Intendance', fromRole: 'Service Administratif', subject: 'Rappel – Frais de scolarité T3', preview: 'Nous vous rappelons que les frais...', body: 'Bonjour,\n\nNous vous rappelons que les frais de scolarité du troisième trimestre sont à régler avant le 10 juin 2024.\n\nPour tout renseignement, veuillez vous rapprocher du service de l\'intendance.\n\nL\'Intendance du Lycée Moderne de Cocody', date: '2024-05-20 10:00', read: true, initials: 'IN', avatarColor: '#e3a008' },
];

// ── SCHEDULE ──────────────────────────────────────────────────────────────
// Day: 0=Lundi, 1=Mardi, 2=Mercredi, 3=Jeudi, 4=Vendredi
export const SCHEDULE: ScheduleSlot[] = [
  { id: 'sc1', day: 0, startTime: '08:00', endTime: '10:00', subject: 'Mathématiques', teacher: 'M. Koné', room: 'Salle 8', color: '#1a56db' },
  { id: 'sc2', day: 0, startTime: '10:15', endTime: '12:15', subject: 'Français', teacher: 'Mme Coulibaly', room: 'Salle 3', color: '#e02424' },
  { id: 'sc3', day: 0, startTime: '14:00', endTime: '16:00', subject: 'Histoire-Géo', teacher: 'Mme Traoré', room: 'Salle 11', color: '#e3a008' },

  { id: 'sc4', day: 1, startTime: '08:00', endTime: '10:00', subject: 'SVT', teacher: 'M. Bamba', room: 'Labo Bio', color: '#0e9f6e' },
  { id: 'sc5', day: 1, startTime: '10:15', endTime: '12:15', subject: 'Physique-Chimie', teacher: 'M. Ouattara', room: 'Labo Physique', color: '#7e3af2' },
  { id: 'sc6', day: 1, startTime: '14:00', endTime: '15:00', subject: 'Anglais', teacher: 'M. Yao', room: 'Salle 5', color: '#ff6b35' },

  { id: 'sc7', day: 2, startTime: '08:00', endTime: '10:00', subject: 'Mathématiques', teacher: 'M. Koné', room: 'Salle 8', color: '#1a56db' },
  { id: 'sc8', day: 2, startTime: '10:15', endTime: '12:15', subject: 'Français', teacher: 'Mme Coulibaly', room: 'Salle 3', color: '#e02424' },

  { id: 'sc9', day: 3, startTime: '08:00', endTime: '10:00', subject: 'Histoire-Géo', teacher: 'Mme Traoré', room: 'Salle 11', color: '#e3a008' },
  { id: 'sc10', day: 3, startTime: '10:15', endTime: '12:15', subject: 'SVT', teacher: 'M. Bamba', room: 'Labo Bio', color: '#0e9f6e' },
  { id: 'sc11', day: 3, startTime: '14:00', endTime: '16:00', subject: 'Physique-Chimie', teacher: 'M. Ouattara', room: 'Labo Physique', color: '#7e3af2' },

  { id: 'sc12', day: 4, startTime: '08:00', endTime: '10:00', subject: 'Mathématiques', teacher: 'M. Koné', room: 'Salle 8', color: '#1a56db' },
  { id: 'sc13', day: 4, startTime: '10:15', endTime: '11:15', subject: 'Anglais', teacher: 'M. Yao', room: 'Salle 5', color: '#ff6b35' },
  { id: 'sc14', day: 4, startTime: '11:15', endTime: '12:15', subject: 'Français', teacher: 'Mme Coulibaly', room: 'Salle 3', color: '#e02424' },
];

// ── ANNOUNCEMENTS ─────────────────────────────────────────────────────────
export const ANNOUNCEMENTS: Announcement[] = [
  { id: 'an1', title: 'Réunion parents-enseignants', body: 'Le samedi 15 juin de 9h à 12h. Présence obligatoire.', date: '2024-05-26', author: 'Direction', type: 'event' },
  { id: 'an2', title: 'Sortie pédagogique SVT', body: 'Jardin Botanique de Bingerville – Vendredi 7 juin.', date: '2024-05-22', author: 'M. Bamba', type: 'info' },
  { id: 'an3', title: 'Rappel frais de scolarité', body: 'Les frais du 3ème trimestre sont à régler avant le 10 juin.', date: '2024-05-20', author: 'Intendance', type: 'warning' },
];

// ── STATS ADMIN ───────────────────────────────────────────────────────────
export const ADMIN_STATS = {
  totalStudents: 847,
  totalTeachers: 56,
  totalClasses: 28,
  presentToday: 792,
  absentToday: 55,
  averageGrade: 12.4,
  passingRate: 78,
};

// ── TEACHER STATS ─────────────────────────────────────────────────────────
export const TEACHER_STATS = {
  totalStudents: 32,
  classAverage: 13.2,
  absentToday: 3,
  pendingCorrections: 5,
  subject: 'Mathématiques',
  class: '3ème A',
};
