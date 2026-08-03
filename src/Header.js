import { Link } from "react-router-dom";
import Nav from "./Nav";
import logoImg from "./assets/Logo.svg";

export default function Header() {
  return (
    <header id="header">
      <div className="container">
        <Link to="/">
        <img src={logoImg} alt="Logo" className="logo"/>
        </Link>
      <Nav />
      </div>
    </header>
  );
}
