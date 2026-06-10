import "./Header.css";
import logo from "../../Assets/Images/MSM-Unify-Logo.png";

function Header() {
  return (
    <header className="header">
      <div className="container">
        <img src={logo} alt="MSM Unify" className="logo" />
      </div>
    </header>
  );
}

export default Header;