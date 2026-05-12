import { FaInstagram, FaPencilAlt, FaTiktok } from 'react-icons/fa';
import { Fragment } from 'react';
import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import MaterialsPage from './components/MaterialsPage';
import SubjectLanding from './components/SubjectLanding';
import VideoLessonsPage from './components/VideoLessonsPage';
import { subjects } from './data/siteData';

function HomePage() {
  return (
    <Layout background="#f7eff5">
      <section className="container home-hero">
        <h1 className="hero-title">Na Medinu</h1>
        <div className="stetho-illustration" aria-hidden="true">
          <span className="tube" />
          <span className="head" />
          <span className="ear left" />
          <span className="ear right" />
        </div>
      </section>

      <section id="o-mne" className="container about-section">
        <div className="about-copy">
          <h2 className="section-title">O mně</h2>
          <p>
            Studenti se lépe učí od někoho, koho znají a komu důvěřují. Úvodní sekce buduje vztah mezi tebou
            a budoucími mediky.
          </p>
          <p>
            Návrh obsahuje prostor pro krátké bio a tvou motivaci, což funguje jako silný call-to-action.
          </p>
        </div>
        <div className="portrait" role="img" aria-label="Místo pro portrétní fotografii lektorky">
          Portrét
        </div>
      </section>
    </Layout>
  );
}

function SubjectPage({ subjectKey, type }) {
  const subject = subjects[subjectKey];
  const content =
    type === 'landing' ? <SubjectLanding subject={subject} /> : type === 'video' ? <VideoLessonsPage subject={subject} /> : <MaterialsPage subject={subject} />;

  return <Layout background={subject.bg}>{content}</Layout>;
}

function SocialPage() {
  const items = [
    { title: 'TikTok', desc: 'Hlavní zdroj krátkých tipů pro studium.', icon: <FaTiktok /> },
    { title: 'Instagram', desc: 'Přímý kontakt s komunitou mediků.', icon: <FaInstagram /> },
    { title: 'FreeNotes', desc: 'Odkaz pro hlubší spolupráci.', icon: <FaPencilAlt /> },
    { title: 'StudyFi', desc: 'Odkaz pro hlubší spolupráci.', icon: '◎' },
  ];

  return (
    <Layout background="#f9eff4">
      <section className="container social-layout section-space">
        <h1 className="mega-title social-title">Sociální sítě</h1>
        <div className="social-grid">
          {items.map((item) => (
            <a href="#" key={item.title} className="rounded-card social-card">
              <span className="social-icon">{item.icon}</span>
              <h2>{item.title}</h2>
              <p>{item.desc}</p>
            </a>
          ))}
        </div>
      </section>
    </Layout>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/socialni-site" element={<SocialPage />} />
      {Object.keys(subjects).map((key) => (
        <Fragment key={key}>
          <Route path={`/${key}`} element={<SubjectPage subjectKey={key} type="landing" />} />
          <Route path={`/${key}/videolekce`} element={<SubjectPage subjectKey={key} type="video" />} />
          <Route path={`/${key}/materialy`} element={<SubjectPage subjectKey={key} type="materials" />} />
        </Fragment>
      ))}
    </Routes>
  );
}
