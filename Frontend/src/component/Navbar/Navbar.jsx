import { Link, NavLink, useNavigate, useSearchParams } from "react-router";
import { CircleUserRound, ShoppingCart } from "lucide-react";
import SearchBar from "../SearchBar/SearchBar";

export default function Navbar({ cartCount = 0 }) {
  const navigate = useNavigate();
  const [params] = useSearchParams();

  const handleSearch = (q) => {
    const next = new URLSearchParams(params);
    if (q) next.set("q", q);
    else next.delete("q");
    const qs = next.toString();
    navigate(qs ? `/browse?${qs}` : "/browse");
  };

  return (
    <nav className="ut-navbar">
      <Link className="ut-logo" to="/home">
        UniTrade
      </Link>

      <ul className="ut-links">
        <li><NavLink to="/home">Home</NavLink></li>
        <li><NavLink to="/browse">Browse</NavLink></li>
        <li><NavLink to="/profile">Profile</NavLink></li>
      </ul>

      <SearchBar
        key={params.get("q") ?? ""} 
        initialValue={params.get("q") ?? ""}
        onSearch={handleSearch}
      />

      <div className="ut-nav-actions">
        {/* <button className="ut-cart" aria-label="Cart">
          <ShoppingCart />
          {cartCount > 0 && <span className="ut-badge">{cartCount}</span>}
        </button> */}
        <button
  className="ut-cart"
  aria-label="Cart"
  onClick={() => navigate("/cart")}
>
  <ShoppingCart />
  {cartCount > 0 && <span className="ut-badge">{cartCount}</span>}
</button>
        <Link className="ut-user" to="/profile" aria-label="Profile">
          <CircleUserRound />
        </Link>
      </div>
    </nav>
  );
}
