import { useState } from 'react';
import Header from '../components/Header';
import BottomNav from '../components/BottomNav';
import { MESSAGES } from '../data/mockData';
import type { Message } from '../data/mockData';
import { useApp } from '../context/useApp';

export default function Messages() {
  const [msgs, setMsgs] = useState<Message[]>(MESSAGES);
  const [selected, setSelected] = useState<Message | null>(null);
  const { setUnreadMessages } = useApp();

  const open = (msg: Message) => {
    if (!msg.read) {
      setMsgs(prev => prev.map(m => m.id === msg.id ? { ...m, read: true } : m));
      setUnreadMessages(msgs.filter(m => !m.read && m.id !== msg.id).length);
    }
    setSelected(msg);
  };

  if (selected) {
    return (
      <div className="page">
        <Header title="Message" showBack />
        <main className="page-content">
          <div className="page-intro">
            <p className="page-intro__eyebrow">Conversation</p>
            <h2 className="page-intro__title">Message détaillé</h2>
            <p className="page-intro__text">Relis l’échange et prépare une réponse rapide si besoin.</p>
          </div>
          <div className="msg-detail">
            <div className="msg-detail__header">
              <div className="msg-detail__avatar" style={{ background: selected.avatarColor }}>
                {selected.initials}
              </div>
              <div className="msg-detail__meta">
                <p className="msg-detail__from">{selected.from}</p>
                <p className="msg-detail__role">{selected.fromRole}</p>
                <p className="msg-detail__date">{selected.date}</p>
              </div>
            </div>
            <h2 className="msg-detail__subject">{selected.subject}</h2>
            <div className="msg-detail__body">
              {selected.body.split('\n').map((line, i) => (
                <p key={i} style={{ minHeight: line === '' ? 12 : 'auto' }}>{line}</p>
              ))}
            </div>
            <div className="msg-detail__reply">
              <input className="msg-reply-input" placeholder="Écrire une réponse..." readOnly />
              <button className="msg-reply-btn" aria-label="Envoyer">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round">
                  <path d="M22 2L11 13M22 2L15 22l-4-9-9-4 20-7z"/>
                </svg>
              </button>
            </div>
          </div>
        </main>
        <BottomNav />
      </div>
    );
  }

  const unread = msgs.filter(m => !m.read).length;

  return (
    <div className="page">
      <Header title="Messages" />
      <main className="page-content">
        <div className="page-intro">
          <p className="page-intro__eyebrow">Communication</p>
          <h2 className="page-intro__title">Boîte de réception</h2>
          <p className="page-intro__text">Retrouve les annonces, les échanges enseignants-parents et les notifications importantes.</p>
        </div>
        {unread > 0 && (
          <div className="msg-unread-banner">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
            </svg>
            {unread} message{unread > 1 ? 's' : ''} non lu{unread > 1 ? 's' : ''}
          </div>
        )}

        <div className="msg-list">
          {msgs.map(msg => (
            <button key={msg.id} className={`msg-item${!msg.read ? ' msg-item--unread' : ''}`} onClick={() => open(msg)}>
              <div className="msg-item__avatar" style={{ background: msg.avatarColor }}>
                {msg.initials}
              </div>
              <div className="msg-item__content">
                <div className="msg-item__top">
                  <span className="msg-item__from">{msg.from}</span>
                  <span className="msg-item__date">{msg.date.split(' ')[0]}</span>
                </div>
                <p className="msg-item__subject">{msg.subject}</p>
                <p className="msg-item__preview">{msg.preview}</p>
              </div>
              {!msg.read && <div className="msg-item__dot"/>}
            </button>
          ))}
        </div>
      </main>
      <BottomNav />
    </div>
  );
}
