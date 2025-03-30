'use client';
import "./WorkCard.css";

type WorkCardProps = {
  image: string;
  title: string;
  description: string;
};

const WorkCard = ({ image, title, description }: WorkCardProps) => {
  return (
    <div className="work-card">
      <img src={image} alt={title} className="work-card-image" />
      <h3 className="work-card-title">{title}</h3>
      <p className="work-card-description">{description}</p>
    </div>
  );
};

export default WorkCard;
