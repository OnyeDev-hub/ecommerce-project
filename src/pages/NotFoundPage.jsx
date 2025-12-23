import { Link } from "react-router";
import { Header } from "../Components/Header";
import SearchIcon from "../assets/images/icons/search-icon.png";
import "./NotFoundPage.css";

export function NotFoundPage() {
  return (
    <>
      <Header />

      <link rel="icon" href="not-found-favicon.png" />

      <div className="container">
        <p className="heading">404</p>
        <div className="second">
          <p className="body-nd-link">Page not found</p>
          <div className="back-container">
            <Link to="/">
              <img className="back-to-home" src={SearchIcon} />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
