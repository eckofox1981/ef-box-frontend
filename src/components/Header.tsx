import { Link } from "react-router-dom";

import EFBoxLogo from "../assets/EFBox-logo.png";

import "../styles/header-footer.css";

export function Header() {
  return (
    <header>
      <div className="title-div">
        <Link to="/">
          <img src={EFBoxLogo} alt="EFBox logo" />
        </Link>
        <i>Your file management project</i>
      </div>
      <ul className="menu-bar">
        <li>
          <a href="" className="ef-link">
            Link
          </a>
        </li>
        <li>
          <a href="" className="ef-link">
            Link
          </a>
        </li>
        <li>
          <a href="" className="ef-link">
            Link
          </a>
        </li>
        <li>
          <button>Login</button>
        </li>
      </ul>
    </header>
  );
}
