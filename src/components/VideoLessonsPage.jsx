import { lessons } from '../data/siteData';

export default function VideoLessonsPage({ subject }) {
  return (
    <section className="container section-space">
      <h1 className="mega-title">model sekce: {subject.label}</h1>
      <h2 className="sub-title">VIDEOLEKCE</h2>
      <div className="lessons-grid">
        {lessons.map((lesson) => (
          <a key={lesson} href="#" className={`lesson-card ${subject.lessonStyle}`}>
            <div className="lesson-thumb">náhled videolekce</div>
            <p>{lesson}</p>
          </a>
        ))}
      </div>
    </section>
  );
}
