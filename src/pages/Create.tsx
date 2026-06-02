import { useState } from 'react';
import Header from '../components/Header';
import BottomNav from '../components/BottomNav';
import { useApp } from '../context/useApp';

type Mode = 'grade' | 'homework' | 'announcement';

export default function Create() {
  const { subjects, addHomework, addAnnouncement, updateSubjectGrade } = useApp();
  const [mode, setMode] = useState<Mode>('grade');
  const [form, setForm] = useState({
    subjectId: subjects[0]?.id ?? '',
    grade: '12',
    title: '',
    dueDate: '',
    body: '',
  });

  const submit = () => {
    if (mode === 'grade') {
      updateSubjectGrade(form.subjectId, Number(form.grade || 0));
      return;
    }
    if (mode === 'homework') {
      const subject = subjects.find(item => item.id === form.subjectId) ?? subjects[0];
      if (!subject || !form.title || !form.dueDate) return;
      addHomework({
        id: `hw-${Date.now()}`,
        subject: subject.name,
        subjectColor: subject.color,
        title: form.title,
        description: 'Créé depuis l’espace de création unifié.',
        dueDate: form.dueDate,
        done: false,
        urgent: false,
        type: 'devoir',
      });
      return;
    }
    if (mode === 'announcement') {
      if (!form.title || !form.body) return;
      addAnnouncement({
        id: `an-${Date.now()}`,
        title: form.title,
        body: form.body,
        date: new Date().toISOString().slice(0, 10),
        author: 'Administration',
        type: 'info',
      });
    }
  };

  return (
    <div className="page">
      <Header title="Créer" showBack />
      <main className="page-content">
        <div className="page-intro">
          <p className="page-intro__eyebrow">Création unifiée</p>
          <h2 className="page-intro__title">Notes, devoirs, annonces</h2>
          <p className="page-intro__text">Un seul écran pour simuler les actions d’administration principales.</p>
        </div>

        <div className="filter-tabs">
          {(['grade', 'homework', 'announcement'] as Mode[]).map(item => (
            <button key={item} className={`filter-tab${mode === item ? ' active' : ''}`} onClick={() => setMode(item)}>
              {item === 'grade' ? 'Note' : item === 'homework' ? 'Devoir' : 'Annonce'}
            </button>
          ))}
        </div>

        <div className="mini-card mini-card--soft">
          <div className="form-grid">
            <select className="text-input" value={form.subjectId} onChange={(e) => setForm(prev => ({ ...prev, subjectId: e.target.value }))}>
              {subjects.map(subject => <option key={subject.id} value={subject.id}>{subject.name}</option>)}
            </select>
            {mode === 'grade' && (
              <input className="text-input" inputMode="decimal" value={form.grade} onChange={(e) => setForm(prev => ({ ...prev, grade: e.target.value }))} placeholder="Nouvelle moyenne" />
            )}
            {mode === 'homework' && (
              <>
                <input className="text-input" value={form.title} onChange={(e) => setForm(prev => ({ ...prev, title: e.target.value }))} placeholder="Titre du devoir" autoComplete="off" />
                <input className="text-input" type="date" value={form.dueDate} onChange={(e) => setForm(prev => ({ ...prev, dueDate: e.target.value }))} />
              </>
            )}
            {mode === 'announcement' && (
              <>
                <input className="text-input" value={form.title} onChange={(e) => setForm(prev => ({ ...prev, title: e.target.value }))} placeholder="Titre" autoComplete="off" />
                <textarea className="text-input" rows={4} value={form.body} onChange={(e) => setForm(prev => ({ ...prev, body: e.target.value }))} placeholder="Contenu" />
              </>
            )}
          </div>
          <button className="login-btn" style={{ marginTop: 12 }} onClick={submit}>Enregistrer</button>
        </div>
      </main>
      <BottomNav />
    </div>
  );
}
