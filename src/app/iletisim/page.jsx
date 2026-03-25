'use client';
import Image from 'next/image';
import styles from './page.module.css';
import { useState } from 'react';

export default function IletisimPage() {
  const [form, setForm] = useState({ ad: '', mesaj: '' });
  const [sent, setSent] = useState(false);

  function handleChange(e) {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSent(true);
  }

  const hours = [
    { gun: 'Pazartesi – Cuma', saat: '07:30 – 20:00', highlight: false },
    { gun: 'Cumartesi', saat: '07:30 – 21:00', highlight: true },
    { gun: 'Pazar', saat: '08:00 – 18:00', highlight: false },
  ];

  return (
    <>
      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroBgImg}>
          <Image
            src="/hero-contact.jpg"
            alt="Adapazarı sokakları sabah"
            fill
            priority
            style={{ objectFit: 'cover', objectPosition: 'center 30%' }}
          />
        </div>
        <div className={styles.heroBg} />
        <div className={styles.heroContent}>
          <span className="tag fade-up fade-up-1">Bize Ulaşın</span>
          <h1 className={`${styles.heroTitle} fade-up fade-up-2`}>
            Bizi <em>Bulun</em>
          </h1>
          <p className={`${styles.heroDesc} fade-up fade-up-3`}>
            Çark Caddesi&apos;nde sabah 07:30&apos;dan itibaren yerimizde oluruz.
          </p>
        </div>
      </section>


      {/* MAIN */}
      <section className={`section ${styles.mainSection}`}>
        <div className="container">
          <div className={styles.grid}>

            {/* INFO COLUMN */}
            <div className={styles.infoCol}>
              <div className={styles.infoCard}>
                <div className={styles.infoTopLine} />

                <div className={styles.infoItem}>
                  <div className={styles.infoIconWrap}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                      <circle cx="12" cy="10" r="3"/>
                    </svg>
                  </div>
                  <div>
                    <h3 className={styles.infoLabel}>Adres</h3>
                    <p>Çark Cd, Şal Sk. No:1</p>
                    <p>Adapazarı / Sakarya</p>
                    <a
                      href="https://maps.google.com/?q=40.7778347,30.3927801"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.mapLink}
                    >
                      Google Maps&apos;te Aç
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>
                    </a>
                  </div>
                </div>

                <div className={styles.infoDivider} />

                <div className={styles.infoItem}>
                  <div className={styles.infoIconWrap}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <circle cx="12" cy="12" r="10"/>
                      <polyline points="12 6 12 12 16 14"/>
                    </svg>
                  </div>
                  <div>
                    <h3 className={styles.infoLabel}>Çalışma Saatleri</h3>
                    <div className={styles.hoursTable}>
                      {hours.map((h, i) => (
                        <div key={i} className={`${styles.hourRow} ${h.highlight ? styles.hourHighlight : ''}`}>
                          <span className={styles.hourDay}>{h.gun}</span>
                          <span className={styles.hourTime}>{h.saat}</span>
                        </div>
                      ))}
                    </div>
                    <p className={styles.earlyNote}>
                      <span>⚡</span>
                      Zeytinli poğaçalar erken biter — sabah gelin!
                    </p>
                  </div>
                </div>

                <div className={styles.infoDivider} />

                <div className={styles.infoItem}>
                  <div className={styles.infoIconWrap}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                    </svg>
                  </div>
                  <div>
                    <h3 className={styles.infoLabel}>Sosyal Medya</h3>
                    <a
                      href="https://www.instagram.com/sakaryaborekcim/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.instagramLink}
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                      </svg>
                      @sakaryaborekcim
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN */}
            <div className={styles.rightCol}>
              {/* MAP */}
              <div className={styles.mapWrapper}>
                <div className={styles.mapOverlay} />
                <iframe
                  title="Börekçim Konumu"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3012.1!2d30.3927801!3d40.7778347!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14ccb389752add01%3A0x722da31c69759673!2zQsOWUkVLw4fEsE0!5e0!3m2!1str!2str!4v1"
                  width="100%"
                  height="280"
                  style={{ border: 0, display: 'block', filter: 'saturate(0.3) brightness(0.6) contrast(1.1)' }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              {/* FORM */}
              <div className={styles.formBox}>
                <div className={styles.formTopLine} />
                <h3 className={styles.formTitle}>Mesaj Bırakın</h3>
                <p className={styles.formSubtitle}>
                  Sorularınız için bize ulaşabilirsiniz.
                </p>

                {sent ? (
                  <div className={styles.successMsg}>
                    <div className={styles.successIcon}>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                    </div>
                    <strong>Mesajınız alındı!</strong>
                    <p>En kısa sürede dönüş yapacağız.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className={styles.form}>
                    <div className={styles.fieldGroup}>
                      <label htmlFor="ad" className={styles.label}>Adınız</label>
                      <input
                        id="ad"
                        name="ad"
                        type="text"
                        placeholder="Adınızı girin"
                        value={form.ad}
                        onChange={handleChange}
                        className={styles.input}
                        required
                      />
                    </div>
                    <div className={styles.fieldGroup}>
                      <label htmlFor="mesaj" className={styles.label}>Mesajınız</label>
                      <textarea
                        id="mesaj"
                        name="mesaj"
                        rows={4}
                        placeholder="Mesajınızı yazın..."
                        value={form.mesaj}
                        onChange={handleChange}
                        className={styles.textarea}
                        required
                      />
                    </div>
                    <button type="submit" className={`btn ${styles.submitBtn}`}>
                      <span>Gönder</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
