
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Search,
  UserRound,
  ShoppingBag,
  ChevronDown,
  Menu,
  X,
  LogOut,
  User,
} from "lucide-react";
import "./Header.css";

function Header() {
  const navigate = useNavigate();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [collectionOpen, setCollectionOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [user, setUser] = useState(null);

  const categories = [
    "Unstitched Three Piece",
    "Stitched Three Piece",
    "Saree",
    "Dupatta",
    "Matching Accessories",
  ];

  const collections = [
    "Signature Silk Katan",
    "Viscose Silk Katan",
    "Royal Pashmina Ensemble",
  ];

  useEffect(() => {
    const loadUser = () => {
      try {
        const savedUser = localStorage.getItem("user");
        setUser(savedUser ? JSON.parse(savedUser) : null);
      } catch {
        setUser(null);
      }
    };

    loadUser();

    window.addEventListener("storage", loadUser);
    window.addEventListener("userUpdated", loadUser);

    return () => {
      window.removeEventListener("storage", loadUser);
      window.removeEventListener("userUpdated", loadUser);
    };
  }, []);

  const closeMenus = () => {
    setCategoryOpen(false);
    setCollectionOpen(false);
    setAccountOpen(false);
    setMobileOpen(false);
  };

  const handleSearch = (e) => {
    e.preventDefault();

    if (searchText.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchText.trim())}`);
      setSearchText("");
      setMobileOpen(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setUser(null);
    setAccountOpen(false);
    setMobileOpen(false);

    window.dispatchEvent(new Event("userUpdated"));
    navigate("/");
  };

  const userName =
    user?.fullName?.split(" ")[0] ||
    user?.name?.split(" ")[0] ||
    user?.firstName ||
    "My Account";

  return (
    <header className="main-header">

      {/* TOP HEADER */}

      <div className="header-top">

        <Link to="/" className="header-logo" onClick={closeMenus}>
          <img
            src="https://dazzlingdivabd.com/assects/dazzling-logo.svg"
            alt="Dazzling Diva"
            className="header-logo-image"
          />
        </Link>

        <div className="header-actions">

          <div className="account-menu">
            <button
              className="account-button"
              onClick={() => {
                setAccountOpen(!accountOpen);
                setCategoryOpen(false);
                setCollectionOpen(false);
              }}
            >
              <UserRound size={21} />

              <span className="account-button-text">
                {user ? userName : "Login / Sign Up"}
              </span>

              <ChevronDown size={15} />
            </button>

            {accountOpen && (
              <div className="account-dropdown">

                {user ? (
                  <>
                    <div className="account-welcome">
                      <User size={20} />

                      <div>
                        <strong>Welcome, {userName}</strong>
                        <span>{user.email || ""}</span>
                      </div>
                    </div>

                    <div className="account-divider"></div>

                    <Link
                      to="/profile"
                      className="account-dropdown-link"
                      onClick={closeMenus}
                    >
                      <User size={17} />
                      My Account
                    </Link>

                    <button
                      className="account-dropdown-link logout-button"
                      onClick={handleLogout}
                    >
                      <LogOut size={17} />
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <div className="account-dropdown-title">
                      Welcome to Dazzling Diva
                    </div>

                    <p className="account-dropdown-description">
                      Login or create an account to continue shopping.
                    </p>

                    <Link
                      to="/login"
                      className="account-login-button"
                      onClick={closeMenus}
                    >
                      Login
                    </Link>

                    <Link
                      to="/signup"
                      className="account-signup-button"
                      onClick={closeMenus}
                    >
                      Sign Up
                    </Link>
                  </>
                )}

              </div>
            )}
          </div>

          <button
            className="header-icon shopping-bag-button"
            onClick={() => alert("Shopping Bag feature coming soon!")}
            aria-label="Shopping Bag"
          >
            <ShoppingBag size={22} />
          </button>

          <button
            className="mobile-menu-button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X size={25} /> : <Menu size={25} />}
          </button>

        </div>
      </div>

      {/* NAVIGATION */}

      <nav className={`header-navigation ${mobileOpen ? "mobile-active" : ""}`}>

        <div className="navigation-container">

          {/* LEFT SIDE */}

          <div className="nav-left">

            <div className="nav-item dropdown-item">

              <button
                className="nav-link dropdown-toggle category-box"
                onClick={() => {
                  setCategoryOpen(!categoryOpen);
                  setCollectionOpen(false);
                }}
              >
                SELECT CATEGORY
                <ChevronDown size={14} />
              </button>

              {categoryOpen && (
                <div className="nav-dropdown">
                  {categories.map((category) => (
                    <Link
                      key={category}
                      to={`/category/${encodeURIComponent(category)}`}
                      className="dropdown-link"
                      onClick={closeMenus}
                    >
                      {category}
                    </Link>
                  ))}
                </div>
              )}

            </div>

            <div className="nav-item dropdown-item">

              <button
                className="nav-link dropdown-toggle collection-box"
                onClick={() => {
                  setCollectionOpen(!collectionOpen);
                  setCategoryOpen(false);
                }}
              >
                COLLECTIONS
                <ChevronDown size={14} />
              </button>

              {collectionOpen && (
                <div className="nav-dropdown">
                  {collections.map((collection) => (
                    <Link
                      key={collection}
                      to={`/collections/${encodeURIComponent(collection)}`}
                      className="dropdown-link"
                      onClick={closeMenus}
                    >
                      {collection}
                    </Link>
                  ))}
                </div>
              )}

            </div>

            <Link
              to="/new-in"
              className="nav-link newin-box"
              onClick={closeMenus}
            >
              NEW IN
            </Link>

          </div>

          {/* CENTER SEARCH */}

          <form className="nav-search-form" onSubmit={handleSearch}>

            <input
              type="text"
              placeholder="Search products..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />

            <button type="submit" aria-label="Search">
              <Search size={19} />
            </button>

          </form>

          {/* RIGHT SIDE */}

          <div className="nav-right">

            <Link
              to="/discount-campaigns"
              className="nav-link offers-box"
              onClick={closeMenus}
            >
              OFFERS
            </Link>

            <Link
              to="/products"
              className="nav-link allproducts-box"
              onClick={closeMenus}
            >
              ALL PRODUCTS
            </Link>

          </div>

        </div>
      </nav>

    </header>
  );
}

export default Header;
