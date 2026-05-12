import { Link } from 'react-router-dom';

export default function SubjectLanding({ subject }) {
  return (
    <section className="container section-space">
      <h1 className="mega-title">model sekce: {subject.label}</h1>
      <div className="cta-grid">
        <Link className="rounded-card action-card" to={`/${subject.key}/videolekce`}>VIDEOLEKCE</Link>
        <Link className="rounded-card action-card" to={`/${subject.key}/materialy`}>MATERIÁLY</Link>
      </div>
    </section>
  );
}
