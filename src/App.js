import React, { useState } from 'react';
import './App.css';
import { generateResponse } from './quranDB';

// ── Mood options ──────────────────────────────────────────────
const MOODS = [
  { emoji: '😰', en: 'I am anxious / afraid',  ur: 'میں پریشان ہوں',     query: 'I am feeling very anxious and afraid and stressed and worried' },
  { emoji: '💔', en: 'I lost someone',          ur: 'میں نے کسی کو کھویا', query: 'I am grieving the loss and death of someone I loved deeply and I am very sad' },
  { emoji: '😔', en: 'I feel hopeless',         ur: 'مجھے امید نہیں',      query: 'I feel completely hopeless and despair no hope giving up lost' },
  { emoji: '💸', en: 'Financial stress',        ur: 'مالی پریشانی',        query: 'I have financial stress money problems poor debt cannot afford' },
  { emoji: '😞', en: 'I feel lonely',           ur: 'میں تنہا ہوں',        query: 'I feel very lonely alone isolated disconnected from everyone' },
  { emoji: '😤', en: 'I am angry',              ur: 'میں غصے میں ہوں',    query: 'I am very angry furious rage cannot control my anger' },
  { emoji: '🤒', en: 'I am ill / in pain',      ur: 'میں بیمار ہوں',       query: 'I am ill sick in pain suffering disease need shifa' },
  { emoji: '🌙', en: 'Seeking guidance',        ur: 'رہنمائی چاہیے',      query: 'I am lost confused need guidance direction decision unclear path' },
];

// ── AyatCard ──────────────────────────────────────────────────
function AyatCard({ ayat, index, onSave, isSaved }) {
  const readAloud = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(ayat.arabic);
      u.lang = 'ar-SA'; u.rate = 0.75;
      window.speechSynthesis.speak(u);
    }
  };

  return (
    <div className="ayat-card" style={{ animationDelay: `${index * 0.18}s` }}>

      {/* Top bar */}
      <div className="card-topbar">
        <div className="card-num">{index + 1}</div>
        <div className="card-ref">{ayat.reference}</div>
        <div className="card-actions">
          <button className="card-btn" title="Read aloud" onClick={readAloud}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
              <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
              <path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>
            </svg>
          </button>
          <button className={`card-btn ${isSaved ? 'card-btn-saved' : ''}`} title={isSaved ? 'Unsave' : 'Save'} onClick={() => onSave(ayat)}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill={isSaved ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
              <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
            </svg>
          </button>
        </div>
      </div>

      {/* Box 1 — Arabic */}
      <div className="ayat-box box-arabic">
        <p className="arabic-text">{ayat.arabic}</p>
      </div>

      <div className="box-sep" />

      {/* Box 2 — Urdu */}
      <div className="ayat-box box-urdu">
        <span className="lang-tag tag-ur">اردو</span>
        <p className="urdu-text">{ayat.urdu}</p>
      </div>

      <div className="box-sep" />

      {/* Box 3 — English */}
      <div className="ayat-box box-english">
        <span className="lang-tag tag-en">EN</span>
        <p className="english-text">{ayat.english}</p>
      </div>

      {/* Reflection */}
      {ayat.reflection && (
        <div className="card-reflection">
          <span className="refl-star">✦</span>
          <span className="refl-text">{ayat.reflection}</span>
        </div>
      )}
    </div>
  );
}

// ── Saved Drawer ──────────────────────────────────────────────
function SavedDrawer({ lang, saved, onClose, onRemove }) {
  return (
    <div className="overlay" onClick={onClose}>
      <div className="drawer" onClick={e => e.stopPropagation()}>
        <div className="drawer-hd">
          <span>{lang === 'ur' ? 'محفوظ آیات' : 'Saved Ayat'}</span>
          <button className="drawer-close" onClick={onClose}>✕</button>
        </div>
        {saved.length === 0
          ? <div className="drawer-empty">{lang === 'ur' ? 'کوئی آیت محفوظ نہیں' : 'No ayat saved yet'}</div>
          : <div className="drawer-list">
              {saved.map((a, i) => (
                <div key={i} className="saved-item">
                  <button className="saved-rm" onClick={() => onRemove(i)}>✕</button>
                  <p className="saved-arabic">{a.arabic}</p>
                  <p className="saved-urdu">{a.urdu}</p>
                  <p className="saved-ref">{a.reference}</p>
                </div>
              ))}
            </div>
        }
      </div>
    </div>
  );
}

// ── Main App ──────────────────────────────────────────────────
export default function App() {
  const [lang, setLang] = useState('en');
  const [screen, setScreen] = useState('home'); // 'home' | 'chat'
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [savedAyat, setSavedAyat] = useState([]);
  const [showSaved, setShowSaved] = useState(false);

  const saveAyat = (ayat) => setSavedAyat(prev =>
    prev.some(a => a.arabic === ayat.arabic) ? prev.filter(a => a.arabic !== ayat.arabic) : [...prev, ayat]
  );
  const isSaved = (ayat) => savedAyat.some(a => a.arabic === ayat.arabic);

  const sendMessage = (text) => {
    if (!text.trim()) return;
    const result = generateResponse(text, lang);
    setMessages(prev => [...prev, { type: 'user', text }, { type: 'bot', ...result }]);
    setInput('');
    setScreen('chat');
    setTimeout(() => {
      document.getElementById('chat-bottom')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const goHome = () => { setScreen('home'); setMessages([]); };

  return (
    <div className="root">
      <div className="bg-glow" />
      <div className="bg-stars" />
      {showSaved && <SavedDrawer lang={lang} saved={savedAyat} onClose={() => setShowSaved(false)} onRemove={i => setSavedAyat(p => p.filter((_,idx)=>idx!==i))} />}

      <div className="app">
        {/* ── HEADER ── */}
        <header className="hdr">
          <div className="hdr-left">
            {screen === 'chat'
              ? <button className="icon-btn" onClick={goHome}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M19 12H5M12 5l-7 7 7 7"/></svg>
                </button>
              : <div style={{width:34}} />
            }
          </div>
          <div className="hdr-center">
            <div className="hdr-bism">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div>
            <div className="hdr-name">Noor &nbsp;·&nbsp; نور</div>
          </div>
          <div className="hdr-right">
            <button className="icon-btn saved-btn" onClick={() => setShowSaved(true)}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
              {savedAyat.length > 0 && <span className="saved-badge">{savedAyat.length}</span>}
            </button>
            <div className="lang-tgl">
              <button className={`lbtn ${lang==='en'?'lbtn-on':''}`} onClick={()=>setLang('en')}>EN</button>
              <button className={`lbtn ${lang==='ur'?'lbtn-on':''}`} onClick={()=>setLang('ur')}>اردو</button>
            </div>
          </div>
        </header>

        {/* ── HOME SCREEN ── */}
        {screen === 'home' && (
          <div className="home">
            <div className="hero">
              <div className="hero-arabic">أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ</div>
              <div className="hero-ref">Ar-Ra'd 13:28</div>
              <div className="hero-sub">{lang==='ur' ? 'آگاہ رہو! اللہ کے ذکر سے دلوں کو اطمینان ملتا ہے' : 'Verily, in the remembrance of Allah do hearts find rest'}</div>
            </div>

            <div className="divider">
              <span className="div-line"/><span className="div-text">{lang==='ur'?'آپ کی پریشانی کیا ہے؟':'What are you going through?'}</span><span className="div-line"/>
            </div>

            <div className="mood-grid">
              {MOODS.map(m => (
                <button key={m.en} className="mood-btn" onClick={() => sendMessage(m.query)}>
                  <span className="mood-em">{m.emoji}</span>
                  <span>{lang==='ur' ? m.ur : m.en}</span>
                </button>
              ))}
            </div>

            <div className="or-text">{lang==='ur' ? 'یا خود لکھیں' : 'or describe your situation'}</div>

            <div className="home-inp-row">
              <textarea className="inp-area" rows={2} value={input}
                onChange={e=>setInput(e.target.value)}
                onKeyDown={e=>{ if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();sendMessage(input);}}}
                placeholder={lang==='ur'?'اپنی پریشانی یہاں لکھیں...':'Share what is on your heart...'}
              />
              <button className="send-btn" onClick={()=>sendMessage(input)} disabled={!input.trim()}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
                </svg>
              </button>
            </div>
          </div>
        )}

        {/* ── CHAT SCREEN ── */}
        {screen === 'chat' && (
          <div className="chat">
            <div className="chat-msgs">
              {messages.map((msg, i) => {
                if (msg.type === 'user') return (
                  <div key={i} className="user-bubble">{msg.text}</div>
                );
                return (
                  <div key={i} className="bot-block">
                    <div className="bot-ack">{msg.acknowledgment}</div>
                    {msg.ayat.map((ayat, j) => (
                      <AyatCard key={j} ayat={ayat} index={j} onSave={saveAyat} isSaved={isSaved(ayat)} />
                    ))}
                  </div>
                );
              })}
              <div id="chat-bottom" />
            </div>

            <div className="chat-inp-bar">
              <textarea className="inp-area" rows={1} value={input}
                onChange={e=>setInput(e.target.value)}
                onKeyDown={e=>{ if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();sendMessage(input);}}}
                placeholder={lang==='ur'?'مزید پوچھیں...':'Ask something else...'}
              />
              <button className="send-btn" onClick={()=>sendMessage(input)} disabled={!input.trim()}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
                </svg>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
