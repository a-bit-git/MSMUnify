import "./Colleges.css";
import CollegeCards from "../CollegeCards/CollegeCards";

function Colleges() {

  const colleges = [
    {
      name: "IILM University, Gurgaon",
      rating: "4.7",
      courses: "20"
    },
    {
      name: "DPG Degree College, Gurgaon",
      rating: "4.2",
      courses: "20"
    },
    {
      name: "Ellen School of Design, Jaipur",
      rating: "4.6",
      courses: "20"
    },
    {
      name: "GD Goenka University, Gurgaon",
      rating: "4.2",
      courses: "20"
    },
    {
      name: "HIMT Group of Institution, Gurgaon",
      rating: "4.5",
      courses: "20"
    },
    {
      name: "IBMR, Gurgaon",
      rating: "4.4",
      courses: "20"
    },
    {
      name: "Amity University, Jaipur",
      rating: "4.5",
      courses: "20"
    },
    {
      name: "Lovely Professional University, Phagwara",
      rating: "4.2",
      courses: "20"
    }
  ];

  return (
    <section className="colleges">

      <h2>Trending Colleges in India</h2>

      <div className="college-grid">

        {colleges.map((college, index) => (
          <CollegeCards
            key={index}
            collegeName={college.name}
            rating={college.rating}
            courses={college.courses}
          />
        ))}

      </div>

    </section>
  );
}

export default Colleges;