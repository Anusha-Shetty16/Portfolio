import "./Navbar.css";
import { ImProfile } from "react-icons/im";
import { MdWorkspacePremium } from "react-icons/md";
import { GoProjectSymlink } from "react-icons/go";
import { GiArchiveResearch } from "react-icons/gi";
import { BsFillTelephoneOutboundFill } from "react-icons/bs";

function Navbar({ activeTab, setActiveTab }) {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <h2 className="navbar-logo">
          <ImProfile /> My Portfolio
        </h2>
        <ul className="navbar-menu">
          <li className="navbar-item">
            <button
              className={`navbar-link ${activeTab === "life" ? "active" : ""}`}
              onClick={() => setActiveTab("life")}
            >
              <MdWorkspacePremium /> Life at Work
            </button>
          </li>
          <li className="navbar-item">
            <button
              className={`navbar-link ${
                activeTab === "projects" ? "active" : ""
              }`}
              onClick={() => setActiveTab("projects")}
            >
              <GoProjectSymlink /> Projects
            </button>
          </li>
          <li className="navbar-item">
            <button
              className={`navbar-link ${
                activeTab === "research" ? "active" : ""
              }`}
              onClick={() => setActiveTab("research")}
            >
              <GiArchiveResearch /> Research
            </button>
          </li>
          <li className="navbar-item">
            <button
              className={`navbar-link ${
                activeTab === "contact" ? "active" : ""
              }`}
              onClick={() => setActiveTab("contact")}
            >
              <BsFillTelephoneOutboundFill /> Contact
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
