import "./CoursesCards.css";

function CoursesCards({ title }) {
  return (
    <div className="course-card">

      <div className="course-image">
        Image
      </div>

      <h3>{title}</h3>

      <div className="course-tags">

        <button></button>

        <button></button>

        <button></button>

        <button className="more-btn">
          +more
        </button>

      </div>

    </div>
  );
}

export default CoursesCards;