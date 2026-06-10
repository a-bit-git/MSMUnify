import "./CoverPage.css";

function CoverPage() {
  return (
    <section className="hero">

      <div className="hero-overlay"></div>

      <div className="hero-content">

        {/* LEFT SECTION */}

        <div className="hero-left">

          <div className="heading-container">

            <h1 className="heading-line">
              Find Universities
            </h1>

            <h1 className="heading-line">
              That Match Your
            </h1>

            <div className="heading-highlight">
              Ambitions
            </div>

          </div>

          <div className="description">

            <p>Get expert counseling, scholarship support,</p>

            <p>university shortlisting, application guidance,</p>

            <p>and visa assistance — all in one platform.</p>

          </div>

          <div className="red-underline"></div>

          <div className="stats-container">

            <div className="stat-box">
              <h2>500+</h2>
              <span>Colleges</span>
            </div>

            <div className="stat-box">
              <h2>1 Lac+</h2>
              <span>Admissions Done</span>
            </div>

            <div className="stat-box">
              <h2>500+</h2>
              <span>Expert Counsellors</span>
            </div>

          </div>

        </div>

        {/* RIGHT SECTION */}

        <div className="hero-right">

          <div className="counselling-form">

            <h3>Talk to Our Counselor</h3>

            <p>
              100,000+ students found their perfect
              university with us. Ready to be next?
            </p>

            <input
              type="text"
              placeholder="Name"
            />

            <input
              type="text"
              placeholder="Phone Number"
            />

            <input
              type="email"
              placeholder="Email"
            />

            <select>
              <option>Select Course</option>
            </select>

            <button>
              Get Free Counselling
            </button>

            <small>
              By proceeding ahead you expressly agree to
              the MSM Unify terms of use and privacy policy.
            </small>

          </div>

        </div>

      </div>

    </section>
  );
}

export default CoverPage;