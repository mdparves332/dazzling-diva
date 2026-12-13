
import { useEffect, useMemo, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  SlidersHorizontal,
  Heart,
  Grid3X3,
  List,
  Share2,
  ShoppingBag,
} from "lucide-react";
import "./Home.css";

const API_URL = "/api/products";

function normalizeValue(value = "") {
  let decodedValue = value;

  try {
    decodedValue = decodeURIComponent(value);
  } catch {
    // Keep original value
  }

  return decodedValue.trim().replace(/\s+/g, " ").toLowerCase();
}

function Home() {
  const { categoryName, collectionName } = useParams();

  const [products, setProducts] = useState([]);
  const [view, setView] = useState("grid");
  const [favorites, setFavorites] = useState([]);
  const [filterOpen, setFilterOpen] = useState(false);
  const [collectionFilter, setCollectionFilter] = useState("all");
  const [sortBy, setSortBy] = useState("latest");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error("Failed to load products.");
        }

        const data = await response.json();

        if (!data.success) {
          throw new Error("Unable to load products.");
        }

        setProducts(data.products || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const uniqueProducts = useMemo(() => {
    const seen = new Set();

    return products.filter((product) => {
      const sku = (product.sku || "").trim().toLowerCase();
      const name = (product.name || "").trim().toLowerCase();
      const category = normalizeValue(product.category || "");

      const duplicateKey = sku
        ? `sku:${sku}`
        : `product:${category}:${name}`;

      if (seen.has(duplicateKey)) {
        return false;
      }

      seen.add(duplicateKey);
      return true;
    });
  }, [products]);

  const collections = useMemo(() => {
    return [
      ...new Set(
        uniqueProducts
          .map((product) => product.collectionName)
          .filter(Boolean)
      ),
    ];
  }, [uniqueProducts]);

  const filteredProducts = useMemo(() => {
    let result = [...uniqueProducts];

    if (categoryName) {
      const selectedCategory = normalizeValue(categoryName);

      result = result.filter(
        (product) =>
          normalizeValue(product.category || "") === selectedCategory
      );
    }

    if (collectionName) {
      const selectedCollection = normalizeValue(collectionName);

      result = result.filter(
        (product) =>
          normalizeValue(product.collectionName || "") ===
          selectedCollection
      );
    }

    if (collectionFilter !== "all") {
      result = result.filter(
        (product) =>
          normalizeValue(product.collectionName || "") ===
          normalizeValue(collectionFilter)
      );
    }

    if (sortBy === "price-low-high") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high-low") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === "name") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else {
      result.sort(
        (a, b) =>
          new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
      );
    }

    return result;
  }, [
    uniqueProducts,
    categoryName,
    collectionName,
    collectionFilter,
    sortBy,
  ]);

  const pageTitle = collectionName
    ? decodeURIComponent(collectionName)
    : categoryName
      ? decodeURIComponent(categoryName)
      : "ALL PRODUCTS";

  const toggleFavorite = (id) => {
    setFavorites((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  const shareProduct = async (product) => {
    const url = `${window.location.origin}/product/${product._id}`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: product.name,
          url,
        });
      } catch (error) {
        if (error.name !== "AbortError") {
          console.log("Sharing failed:", error);
        }
      }
    } else {
      try {
        await navigator.clipboard.writeText(url);
        alert("Product link copied!");
      } catch {
        alert("Unable to copy product link.");
      }
    }
  };

  return (
    <main className="products-page">
      <div className="collection-heading">
        <h1>{pageTitle}</h1>
        <p>
          Discover our beautiful collection of traditional fashion.
        </p>
      </div>

      <div className="products-toolbar">
        <div className="toolbar-left">
          <button
            className="filter-button"
            onClick={() => setFilterOpen(!filterOpen)}
          >
            <SlidersHorizontal size={20} />
            <span>Filter Products</span>
          </button>

          <span className="product-count">
            Showing <strong>{filteredProducts.length}</strong> Products
          </span>
        </div>

        <div className="toolbar-right">
          <label htmlFor="product-sort">Sort by:</label>

          <select
            id="product-sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="latest">Latest First</option>
            <option value="price-low-high">Price: Low to High</option>
            <option value="price-high-low">Price: High to Low</option>
            <option value="name">Name: A to Z</option>
          </select>

          <div className="view-buttons">
            <button
              className={view === "grid" ? "active" : ""}
              onClick={() => setView("grid")}
              aria-label="Grid view"
            >
              <Grid3X3 size={19} />
            </button>

            <button
              className={view === "list" ? "active" : ""}
              onClick={() => setView("list")}
              aria-label="List view"
            >
              <List size={21} />
            </button>
          </div>
        </div>
      </div>

      {filterOpen && (
        <div className="filter-panel">
          <strong>Filter by Collection</strong>

          <select
            value={collectionFilter}
            onChange={(e) => setCollectionFilter(e.target.value)}
          >
            <option value="all">All Collections</option>

            {collections.map((collection) => (
              <option key={collection} value={collection}>
                {collection}
              </option>
            ))}
          </select>

          <button
            onClick={() => {
              setCollectionFilter("all");
              setFilterOpen(false);
            }}
          >
            Clear Filter
          </button>
        </div>
      )}

      {loading && (
        <div className="products-message">
          Loading products...
        </div>
      )}

      {!loading && error && (
        <div className="products-message error-message">
          {error}
          <p>Please make sure the backend server is running.</p>
        </div>
      )}

      {!loading && !error && filteredProducts.length === 0 && (
        <div className="products-message">
          <h2>No Products Found</h2>
          <p>
            There are currently no products in this collection.
          </p>
          <Link to="/products">View All Products</Link>
        </div>
      )}

      {!loading && !error && filteredProducts.length > 0 && (
        <div
          className={`products-grid ${
            view === "list" ? "list-view" : ""
          }`}
        >
          {filteredProducts.map((product) => (
            <div className="product-card" key={product._id}>
              <div className="product-image">
                <img
                  src={product.images?.[0] || "/images/placeholder.png"}
                  alt={product.name}
                  loading="lazy"
                />

                {product.isNewArrival && (
                  <span className="new-badge">NEW</span>
                )}

                <button
                  className={`favorite-button ${
                    favorites.includes(product._id) ? "selected" : ""
                  }`}
                  onClick={() => toggleFavorite(product._id)}
                  aria-label="Add to favorites"
                >
                  <Heart
                    size={22}
                    fill={
                      favorites.includes(product._id)
                        ? "currentColor"
                        : "none"
                    }
                  />
                </button>

                <button
                  className="share-button"
                  onClick={() => shareProduct(product)}
                  aria-label="Share product"
                >
                  <Share2 size={20} />
                </button>

                <Link
                  to={`/product/${product._id}`}
                  className="view-details"
                >
                  View Details
                </Link>
              </div>

              <div className="product-info">
                <h3 title={product.name}>
                  {product.name}
                </h3>

                <p>
                  ৳{Number(product.price).toLocaleString("en-BD")}
                </p>

                <span className="product-stock">
                  {product.availability}
                </span>

                <Link
                  to={`/product/${product._id}`}
                  className="order-now"
                >
                  <ShoppingBag size={17} />
                  ORDER NOW
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}

export default Home;
