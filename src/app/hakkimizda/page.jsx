import Image from 'next/image';
import Link from 'next/link';
import styles from './page.module.css';

export const metadata = {
  title: 'Hakkımızda',
  description:
    'Osman Abi — Adapazarı\'nın sevilen esnafı. Yılların getirdiği güven, sıcaklık ve samimi esnaflık.',
};

const values = [
  {
    icon: '⏰',
    title: 'Her Sabah Taze',
    desc: 'Saat 07:30\'da fırından çıkan poğaçalar hiçbir zaman önceki günden kalmaz. Her gün sıfırdan başlar.',
  },
  {
    icon: '🫒',
    title: 'Gerçek Malzeme',
    desc: 'Zeytinli poğaçada gerçek zeytin var. Peynirli böreğin içi dolu. Kestirme yol yok.',
  },
  {
    icon: '🤝',
    title: 'Gerçek Esnaflık',
    desc: 'Osman Abi\'nin farkı ürünün ötesinde. Güler yüzü, dürüstlüğü ve güveni yıllar içinde kazanıldı.',
  },
  {
    icon: '❤️',
    title: 'Mahalle Sıcaklığı',
    desc: 'Müşteriler yıllardır aynı yüzler. Adapazarı\'nın insanlarıyla büyüdü, onlarla bir oldu.',
  },
];

export default function HakkimizdaPage() {
  return (
    <>
      {/* PAGE HERO */}
      <section className={styles.hero}>
        <div className={styles.heroBgImg}>
          <Image
            src="/hero-about.jpg"
            alt="Adapazarı çarşısı"
            fill
            priority
            style={{ objectFit: 'cover', objectPosition: 'center 40%' }}
          />
        </div>
        <div className={styles.heroBg} />
        <div className={styles.heroContent}>
          <span className="tag fade-up fade-up-1">Bizi Tanıyın</span>
          <h1 className={`${styles.heroTitle} fade-up fade-up-2`}>
            Osman Abi&apos;nin <em>Hikâyesi</em>
          </h1>
          <div className="divider fade-up fade-up-3" style={{ margin: '24px auto' }} />
          <p className={`${styles.heroDesc} fade-up fade-up-4`}>
            Bir esnafın değeri, sattığından değil — durduğu yerden belli olur.
          </p>
        </div>
      </section>

      {/* STORY */}
      <section className={`section ${styles.storySection}`}>
        <div className="container">
          <div className={styles.storyGrid}>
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

            <div className={styles.storyText}>
              <span className="tag">Köklü Bir Esnaf</span>
              <h2 className={styles.storyTitle}>
                Sabah Erkenden Kalkmak<br />
                <em>Bir Tercih Değil,<br />Bir Karakter.</em>
              </h2>
              <div className="divider divider-left" />
              <p>
                Osman Abi, Adapazarı'nda onlarca yıldır aynı köşede duran,
                değişmeyen, güvenilen biridir. Börekçiliği bir kenara bırakırsanız bile —
                insanlar ona güler yüzü, dürüstlüğü ve samimi esnaflığı için geliyor.
              </p>
              <p>
                Saat 07:30'a gelmeden dükkanın önünde birikmeye başlayan müşteriler
                bunun en güzel kanıtı. Çoğu tanıdık yüzler. Yıllardır aynı saatte,
                aynı köşede, aynı sıcaklıkla karşılanıyorlar.
              </p>
              <p>
                <strong>Esnaflık böyle bir şey işte.</strong> Ne yapsan yapsan,
                sonunda insan ilişkileri belirliyor her şeyi. Osman Abi bunu
                söylemez ama her sabah gösterir.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className={`section ${styles.valuesSection}`}>
        <div className="container">
          <div className={styles.sectionHead}>
            <span className="tag">Değerlerimiz</span>
            <h2 className={styles.sectionTitle}>Bizi Biz Yapan <em>Şeyler</em></h2>
            <div className="divider" />
          </div>

          <div className={styles.valuesGrid}>
            {values.map((v, i) => (
              <div key={i} className={styles.valueCard}>
                <div className={styles.valueCardGlow} />
                <div className={styles.valueIconWrap}>
                  <span className={styles.valueIcon}>{v.icon}</span>
                </div>
                <h3 className={styles.valueName}>{v.title}</h3>
                <p className={styles.valueDesc}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OLIVE STORY */}
      <section className={`section ${styles.oliveStory}`}>
        <div className="container">
          <div className={styles.oliveBox}>
            <div className={styles.oliveBoxLeft}>
              <div className={styles.oliveCircle}>
                <span className={styles.oliveGiant}>🫒</span>
              </div>
            </div>
            <div className={styles.oliveBoxRight}>
              <span className="tag">Ünlü Lezzet</span>
              <h2 className={styles.oliveTitle}>
                &ldquo;Zeytinsi&rdquo; Değil,<br /><em>Gerçekten Zeytinli</em>
              </h2>
              <div className="divider divider-left" />
              <p>
                Sosyal medyada &ldquo;zeytinli poğaça&rdquo; diye çıkan ürünlerin
                büyük çoğunluğu zeytin tadını simüle etmek için yapılır.
                Osman Abi&apos;nin zeytinlisi bambaşka — içi gerçekten zeytin dolu.
              </p>
              <p style={{ marginTop: '14px' }}>
                Bu detay küçük görünür, ama ilk ısırıkta farkı anlarsınız.
                Anlayınca geri dönersiniz. Herkes döner.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={styles.ctaBand}>
        <div className={styles.ctaBandBg} />
        <div className={styles.ctaBandInner}>
          <span className="tag" style={{ marginBottom: '16px', display: 'inline-block' }}>Gelin Tanışalım</span>
          <h2>Bir Sabah <em>Uğrayın</em></h2>
          <p>Her gün 07:30&apos;da hazırız. Çark Caddesi&apos;nde.</p>
          <Link href="/iletisim" className="btn">
            <span>Adres & İletişim</span>
          </Link>
        </div>
      </section>
    </>
  );
}
