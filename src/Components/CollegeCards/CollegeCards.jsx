import "./CollegeCards.css";

function CollegeCards({
  collegeName,
  rating,
  courses
}) {
  return (
    <div className="college-card">

      <div className="college-image">
        Image
      </div>

      <div className="college-bottom">

        <div className="college-rating">

          <span className="star">
            ★
          </span>

          <span className="rating-number">
            {rating}
          </span>

          <span className="courses-count">
            {courses} Courses
          </span>

        </div>

        <div className="college-name">
          {collegeName}
        </div>

      </div>

    </div>
  );
}

export default CollegeCards;