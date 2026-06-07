import { Link } from "react-router-dom";

import "../styles/header-footer.css";
import { Home } from "../pages/Home";

export function Header() {
  return (
    <header>
      <div className="title-div">
        <h1>
          <Link to="/">EFBox</Link>
        </h1>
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
