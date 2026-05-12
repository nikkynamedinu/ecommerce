import { materialSections } from '../data/siteData';

export default function MaterialsPage({ subject }) {
  return (
    <section className="container section-space">
      <h1 className="mega-title">model sekce: {subject.label}</h1>
      <h2 className="sub-title">MATERIÁLY</h2>
      <div className="materials-wrap">
        <article className="rounded-card materials-card">
          {materialSections.map((section) => (
            <section key={section.number} className="material-row">
              <div className="material-number">{section.number}</div>
              <div>
                <h3>{section.title}</h3>
                <ul>
                  {section.items.map((item) => <li key={item}><a href="#">{item}</a></li>)}
                </ul>
              </div>
            </section>
          ))}
        </article>
        <aside className="rounded-card thumb-placeholder">YouTube Thumbnail</aside>
      </div>
    </section>
  );
}
