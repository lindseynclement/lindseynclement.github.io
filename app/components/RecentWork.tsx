'use client';
import WorkCard from "./WorkCard";

const RecentWork = () => {
    return (
        <div>
            <img src="/landing-img/recent-work-rectangle.png" alt="recent-work-rectangle" className="recent-work-rectangle" />
            <img src="/landing-img/recent-work-text.svg" alt="recent-work-text" className="recent-work-text" />
            <img src="/landing-img/recent-work-lei.svg" alt="recent-work-lei" className="recent-work-lei" />

            <section className="recent-work-section">
                <div className="work-card-grid">
                    <WorkCard
                    image="/project1.png"
                    title="Project 1"
                    description="An awesome site about cats."
                    />
                    <WorkCard
                    image="/project2.png"
                    title="Project 2"
                    description="A portfolio for a local artist."
                    />
                    <WorkCard
                    image="/project3.png"
                    title="Project 3"
                    description="A custom e-commerce platform."
                    />
                </div>
            </section>
        </div>
      );
    };
export default RecentWork;