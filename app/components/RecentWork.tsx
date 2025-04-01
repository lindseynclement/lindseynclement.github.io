'use client';
import WorkCard from "./work-cards/WorkCard";

const RecentWork = () => {
    return (
        <div className="recent-work-container">
            <img src="/landing-img/recentWork.svg" alt="" className="recent-work" />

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