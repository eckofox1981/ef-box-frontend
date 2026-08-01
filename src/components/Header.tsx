import { Link, useNavigate } from "react-router-dom";

import EFBoxLogo from "../assets/EFBox-logo.png";

import "../styles/header-footer.css";
import { useState } from "react";
import classNames from "classnames";
import { useHiddenOnLoggedOutStore } from "../store/HiddenOnLoggedOut";
import { Search } from "./modals/Search";
import { logout } from "../services/UserService";
import { useToastStore } from "../store/ToastStore";
import { ToastType } from "../objects/enums/ToastType";

export function Header() {
  const [query, setQuery] = useState<string>("");
  const [showSearch, setShowSearch] = useState("hidden");
  const hiddenOnLoggedOutStore = useHiddenOnLoggedOutStore(
    (s) => s.hiddenOnLoggedOut,
  );
  const showToast = useToastStore((s) => s.showToast);
  const navigate = useNavigate();

  const displaySearch = () => setShowSearch("");

  const emptyCookie = async () => {
    const response = await logout();

    if (response.success) {
      showToast(
        ToastType.OK,
        "Logging out",
        "You are being logged out. Redirecting to start page.",
      );
      navigate("/");
    } else {
      showToast(
        ToastType.ERROR,
        "Could not logout",
        `Somehting went wrong, your session will end in a couple of minutes if inactive. Reason: ${response.message}`,
      );
    }
  };

  const hideSearch = () => {
    setShowSearch("hidden");
    setQuery("");
  };

  return (
    <header>
      <div className="title-div">
        <Link to="/">
          <img src={EFBoxLogo} alt="EFBox logo" />
        </Link>
        <i>Your file management project</i>
      </div>
      <ul className={classNames("menu-bar", hiddenOnLoggedOutStore.visible)}>
        <li>
          <input
            className="search-input"
            type="text"
            placeholder="Search your folders"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </li>
        <li>
          <button className="folder-and-file-button" onClick={displaySearch}>
            Search
          </button>
        </li>
        <li>
          <button className="account-button" onClick={emptyCookie}>
            Logout
          </button>
        </li>
      </ul>
      <Search searchQuery={query} visible={showSearch} hide={hideSearch} />
    </header>
  );
}
