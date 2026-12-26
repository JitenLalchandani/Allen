/* eslint-disable @next/next/no-img-element */

type CourseCardProps = {
  image: string;
  title: string;
  description: string;
  target: string;
  startingDate: string;
  seatsLeft: number;
};

export default function CourseCard({
  image,
  title,
  description,
  target,
  startingDate,
  seatsLeft,
}: CourseCardProps) {
  return (
    <div className="course-card">

      <div className="course-header">
        <img
          src={image}
          alt={title}
          className="course-image"
        />

        <div className="course-details">
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
      </div>

      <div className="course-footer">
        <div className="course-info">
          <span>
            Target: <strong>{target}</strong>
          </span>

          <span>
            Starting: <strong>{startingDate}</strong>
          </span>
        </div>

        <div className="seats-left">
          ⚡ {seatsLeft} SEATS LEFT
        </div>
      </div>

    </div>
  );
}