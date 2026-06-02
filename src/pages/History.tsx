import Header from '../components/Header';
import BottomNav from '../components/BottomNav';
import { useApp } from '../context/useApp';

export default function History() {
  const { activityLog } = useApp();

  const exportHistory = () => {
    const content = activityLog.map(item => `${item.date} | ${item.title} | ${item.detail}`).join('\n');
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'eduk-historique.txt';
    anchor.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="page">
      <Header title="Historique" showBack />
      <main className="page-content">
        <div className="page-intro">
          <p className="page-intro__eyebrow">Journal local</p>
          <h2 className="page-intro__title">Actions récentes</h2>
          <p className="page-intro__text">Toutes les modifications simulées stockées en localStorage.</p>
        </div>

        <section className="section">
          <button className="role-link-card role-link-card--purple" onClick={exportHistory}>
            <div>
              <p className="role-link-card__title">Exporter l’historique</p>
              <p className="role-link-card__text">Télécharger un résumé texte des dernières actions.</p>
            </div>
            <span className="role-link-card__cta">Exporter</span>
          </button>
        </section>

        <div className="mini-stack">
          {activityLog.length > 0 ? activityLog.map(item => (
            <div key={item.id} className="mini-card mini-card--soft mini-card--timeline">
              <p className="mini-card__title">{item.title}</p>
              <p className="mini-card__text">{item.detail}</p>
              <p className="mini-card__text">{new Date(item.date).toLocaleString('fr-FR')}</p>
            </div>
          )) : (
            <div className="mini-card mini-card--soft">
              <p className="mini-card__title">Aucune activité</p>
              <p className="mini-card__text">Effectue une action depuis Créer, Profil ou les sous-pages pour voir l’historique ici.</p>
            </div>
          )}
        </div>
      </main>
      <BottomNav />
    </div>
  );
}
