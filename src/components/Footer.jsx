import Image from 'next/image';
import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.glow} />
      <div className={styles.inner}>
        <div className={styles.brand}>
          <Link href="/" className={styles.logoWrap}>
            <Image
              src="/logo.png"
              alt="Börekçim Logo"
              width={180}
              height={68}
              style={{ objectFit: 'contain', objectPosition: 'left center', filter: 'brightness(0) invert(1) sepia(1) saturate(3) hue-rotate(10deg)' }}
            />
          </Link>
          <p className={styles.tagline}>
            Her sabah saat 07:30&apos;da taze poğaça<br />ve börekler sizin için hazır.
          </p>
          <a
            href="https://www.instagram.com/sakaryaborekcim/"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.instagram}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
            </svg>
            @sakaryaborekcim
          </a>
        </div>

        <div className={styles.col}>
          <h4 className={styles.colTitle}>Sayfalar</h4>
          <div className={styles.colLine} />
          <ul>
            <li><Link href="/">Ana Sayfa</Link></li>
            <li><Link href="/hakkimizda">Hakkımızda</Link></li>
            <li><Link href="/iletisim">İletişim</Link></li>
          </ul>
        </div>

        <div className={styles.col}>
          <h4 className={styles.colTitle}>İletişim</h4>
          <div className={styles.colLine} />
          <ul>
            <li>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
              Çark Cd, Şal Sk. No:1
            </li>
            <li style={{ paddingLeft: '22px' }}>Adapazarı / Sakarya</li>
            <li>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <polyline points="12 6 12 12 16 14"/>
              </svg>
              Her gün 07:30 – 20:00
            </li>
          </ul>
        </div>
      </div>

      <div className={styles.bottom}>
        <div className={styles.bottomLine} />
        <div className={styles.bottomInner}>
          <p>© {new Date().getFullYear()} Börekçim — Osman Usta&apos;nın Yeri</p>
          <p className={styles.bottomRight}>Bildiğin Lezzet...</p>
        </div>
      </div>
    </footer>
  );
}
