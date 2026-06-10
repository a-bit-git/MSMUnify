import "./Placement.css";

function Placement() {

  const companies = [
    1, 2, 3, 4, 5, 6,
    7, 8, 9, 10, 11, 12
  ];

  return (
    <section className="placement">

      <div className="placement-container">

        <h2>Placement Partners</h2>

        <div className="placement-grid">

          {companies.map((company) => (
            <div
              key={company}
              className="company-card"
            >
              Logo
            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default Placement;