import { useState } from "react";
import "./Courses.css";
import CoursesCards from "../CoursesCards/CoursesCards";

function Courses() {

  const courses = [
    "Engineering",
    "Agriculture",
    "Commerce",
    "Information Technology",
    "Design",
    "Arts & Humanities",
    "Hotel Management",
    "Law",

    "Engineering",
    "Agriculture",
    "Commerce",
    "Information Technology",
    "Design",
    "Arts & Humanities",
    "Hotel Management",
    "Law"
  ];

  const [page, setPage] = useState(0);

  const cardsPerPage = 8;

  const startIndex = page * cardsPerPage;

  const visibleCards = courses.slice(
    startIndex,
    startIndex + cardsPerPage
  );

  return (
    <section className="courses">

      <h2>Top Most Courses Offered</h2>

      <div className="course-grid">

        {visibleCards.map((course, index) => (
          <CoursesCards
            key={index}
            title={course}
          />
        ))}

      </div>

      <div className="pagination">

        <span
          className={page === 0 ? "dot active" : "dot"}
          onClick={() => setPage(0)}
        ></span>

        <span
          className={page === 1 ? "dot active" : "dot"}
          onClick={() => setPage(1)}
        ></span>

      </div>

    </section>
  );
}

export default Courses;