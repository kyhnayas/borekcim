import Image from 'next/image';
import Link from 'next/link';
import styles from './page.module.css';

export default function HomePage() {
  const menu = [
    {
      icon: '🫒',
      name: 'Zeytinli Poğaça',
      desc: 'Sosyal medyadaki "zeytinsi" poğaçalarla karıştırmayın. Osman Abi\'nin zeytinlisi — içi gerçekten zeytin dolu.',
      badge: 'En Sevilen',
      accent: 'amber',
    },
    {
      icon: '🧀',
      name: 'Peynirli Poğaça',
      desc: 'Altın sarısı, karamelize dış kabuk. Bol beyaz peynirli iç. Sabahın ilk ısısıyla yenilir.',
      badge: null,
      accent: 'neutral',
    },
    {
      icon: '🥬',
      name: 'Ispanaklı Börek',
      desc: 'Taze ıspanak, ince yufka. Her dilimi kendi içinde bir dünya olan börek.',
      badge: null,
      accent: 'neutral',
    },
    {
      icon: '🥩',
      name: 'Kıymalı Börek',
      desc: 'Baharatlı kıyma, çıtır hamur. Sabah kahvaltısından öğle arası yemeğine kadar yakışır.',
      badge: null,
      accent: 'neutral',
    },
    {
      icon: '🫙',
      name: 'Patatesli Börek',
      desc: 'Sade ve doyurucu. Yıllardır değişmeyen hane halkı favorisi.',
      badge: null,
      accent: 'neutral',
    },
    {
      icon: '🧅',
      name: 'Mevsim Böreği',
      desc: 'Mevsime göre değişen özel dolgular. Gelin, ne çıktığını siz sorun.',
      badge: 'Günlük Sürpriz',
      accent: 'crimson',
    },
  ];

  const stats = [
    { number: '07:30', label: 'Her gün taze çıkış' },
    { number: '20+', label: 'Yıllık esnaflık' },
    { number: '6+', label: 'Özel tarif' },
    { number: '❤️', label: 'Bildiğin lezzet' },
  ];

  return (
    <>
      {/* ═══════════ HERO ═══════════ */}
      <section className={styles.hero}>
        <div className={styles.heroBgImg}>
          <Image
            src="/hero-home.jpg"
            alt="Taze börek ve poğaçalar"
            fill
            priority
            style={{ objectFit: 'cover', objectPosition: 'center' }}
          />
        </div>
        <div className={styles.heroBg} />
        <div className={styles.heroParticles}>
          {[...Array(6)].map((_, i) => (
            <div key={i} className={styles.particle} style={{ '--i': i }} />
          ))}
        </div>

        <div className={styles.heroContent}>
          <div className={`tag ${styles.heroTag} fade-up fade-up-1`}>
            <span className={styles.tagDot} />
            Adapazarı&apos;nın Sevilen Esnafı
          </div>

          <h1 className={`${styles.heroTitle} fade-up fade-up-2`}>
            Her Sabah<br />
            <em className={styles.heroTitleEm}>07:30&apos;da</em>{' '}
            <span className={styles.heroTitleLight}>Hazır.</span>
          </h1>

          <p className={`${styles.heroDesc} fade-up fade-up-3`}>
            Osman Abi'nin tezgâhı — yıllardır aynı enerji, aynı özen,<br />
            aynı sıcaklıkla. Her sabah taze.
          </p>

          <div className={`${styles.heroActions} fade-up fade-up-4`}>
            <Link href="/hakkimizda" className="btn">
              <span>Bizi Tanıyın</span>
            </Link>
            <Link href="/iletisim" className="btn btn-outline">
              <span>Yol Tarifi Al</span>
            </Link>
          </div>
        </div>

        <div className={styles.heroScroll}>
          <div className={styles.scrollDot} />
        </div>
      </section>

      {/* ═══════════ STATS STRIP ═══════════ */}
      <div className={styles.statsStrip}>
        <div className={styles.statsInner}>
          {stats.map((s, i) => (
            <div key={i} className={styles.statItem}>
              <strong className={styles.statNum}>{s.number}</strong>
              <span className={styles.statLabel}>{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ═══════════ MENU ═══════════ */}
      <section className={`section ${styles.menuSection}`}>
        <div className="container">
          <div className={styles.sectionHead}>
            <span className="tag section-eyebrow">Menümüz</span>
            <h2 className={`section-title ${styles.sectionTitle}`}>
              Tezgahtaki <em>Lezzetler</em>
            </h2>
            <div className="divider" />
            <p className="section-desc" style={{ margin: '0 auto' }}>
              Sabahın erken saatlerinde, her biri aynı özenle hazırlanır.
            </p>
          </div>

          <div className={styles.menuGrid}>
            {menu.map((item, i) => (
              <div
                key={i}
                className={`${styles.menuCard} ${item.accent === 'amber' ? styles.menuCardAmber : ''} ${item.accent === 'crimson' ? styles.menuCardCrimson : ''}`}
              >
                {item.badge && (
                  <span className={`tag ${styles.menuBadge} ${item.accent === 'crimson' ? styles.badgeCrimson : ''}`}>
                    {item.badge}
                  </span>
                )}
                <div className={styles.menuCardGlow} />
                <span className={styles.menuIcon}>{item.icon}</span>
                <h3 className={styles.menuName}>{item.name}</h3>
                <p className={styles.menuDesc}>{item.desc}</p>
                <div className={styles.menuCardLine} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ STORY BANNER ═══════════ */}
      <section className={styles.storyBanner}>
        <div className={styles.storyBannerBg} />
        <div className={styles.storyBannerInner}>
          <div className={styles.storyLeft}>
            <div className={styles.storyPhoto}>
              <Image
                src="/osman_abi.png"
                alt="Osman Abi"
                fill
                style={{ objectFit: 'cover', objectPosition: 'center top' }}
              />
              <div className={styles.photoCaption}>
                <span className={styles.captionDot} />
                Osman Abi — Adapazarı
              </div>
              <div className={styles.photoOrnamentTL} />
              <div className={styles.photoOrnamentBR} />
            </div>
            <div className={styles.storyOrnament} />
          </div>

          <div className={styles.storyRight}>
            <span className="tag">Osman Abi</span>
            <blockquote className={styles.storyQuote}>
              &ldquo;Esnaf olmak bir meslek değil, bir duruş meselesidir.&rdquo;
            </blockquote>
            <div className="divider divider-left" />
            <p className={styles.storyText}>
              Osman Abi, yıllardır çevresindeki insanlara börekle değil,
              güler yüzüyle, dürüstlüğüyle ve samimi esnaflığıyla tanınan biri.
              Tezgâhındaki sıcaklık, içindeki malzeme kadar gerçek.
            </p>
            <Link href="/hakkimizda" className="btn">
              <span>Hikayesini Okuyun</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════ FEATURE STRIP ═══════════ */}
      <section className={styles.featureStrip}>
        <div className="container">
          <div className={styles.featureGrid}>
            <div className={styles.featureItem}>
              <div className={styles.featureIcon}>🫒</div>
              <h3 className={styles.featureTitle}>İçi Gerçekten Dolu</h3>
              <p className={styles.featureDesc}>
                Zeytinli poğaçada gerçek zeytin var.
                Tadına bakınca fark anlayacaksınız.
              </p>
            </div>
            <div className={styles.featureDivider} />
            <div className={styles.featureItem}>
              <div className={styles.featureIcon}>🔥</div>
              <h3 className={styles.featureTitle}>Her Sabah Taze</h3>
              <p className={styles.featureDesc}>
                Dün kalan bugün çıkmaz.
                Fırından taze, tezgâhta sıcak.
              </p>
            </div>
            <div className={styles.featureDivider} />
            <div className={styles.featureItem}>
              <div className={styles.featureIcon}>📍</div>
              <h3 className={styles.featureTitle}>Çark Caddesi</h3>
              <p className={styles.featureDesc}>
                Adapazarı merkezinde, yıllardır aynı köşede.
                Bulmak kolay, unutmak zor.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ CTA ═══════════ */}
      <section className={styles.cta}>
        <div className={styles.ctaBg} />
        <div className={styles.ctaInner}>
          <span className={`tag ${styles.ctaTag}`}>Sizi Bekliyoruz</span>
          <h2 className={styles.ctaTitle}>
            Sabah <em>07:30&apos;da</em> Bir Bakalım
          </h2>
          <p className={styles.ctaDesc}>
            Çark Caddesi&apos;nde, her sabah yerindeyiz.<br />
            Bir uğrayın, gerisini anlarsınız.
          </p>
          <div className={styles.ctaActions}>
            <Link href="/iletisim" className="btn">
              <span>Adresimizi Görün</span>
            </Link>
            <Link href="/hakkimizda" className="btn btn-ghost">
              <span>Hakkımızda</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
