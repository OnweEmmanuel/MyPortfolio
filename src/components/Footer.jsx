import { location } from "../data.js";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <span>
          © {new Date().getFullYear()} <b>emmanuel.onwe</b>, built with React
        </span>
        <span>
          based in <b>{location.country}</b> · open to remote opportunities worldwide
        </span>
      </div>
    </footer>
  );
}
