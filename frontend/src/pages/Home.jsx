
import { useEffect, useMemo, useState } from "react";
import { useLocation, useParams, Link } from "react-router-dom";
import {
    SlidersHorizontal,
    Heart,
    Grid3X3,
    List,
    Share2,
    X,
    ArrowRight,
    Truck,
    ShieldCheck,
    Sparkles,
    PartyPopper,
    Phone,
    MessageCircle,
    ArrowUp,
    Mail,
    MapPin,
    ShoppingBag,
} from "lucide-react";
import "./Home.css";

import category1 from "../assets/category1.jpg";
import category2 from "../assets/category2.jpg";
import category3 from "../assets/category3.jpg";
import category4 from "../assets/category4.jpg";
import category5 from "../assets/category5.jpg";

const API_URL = "http://localhost:5000/api/products";

const bannerImages = {
    signature:
        "https://res.cloudinary.com/zm9w3ipo/image/upload/v1789098050/qtavjz0h5doqi1lmfvau.png",
    newArrival:
        "https://res.cloudinary.com/zm9w3ipo/image/upload/v1789100918/djj8hwnq5oybano1kzwa.png",
    pureKatan:
        "https://res.cloudinary.com/zm9w3ipo/image/upload/v1789099479/lgkqwlnq8ubicxmfay1z.png",
    luxury:
        "https://res.cloudinary.com/zm9w3ipo/image/upload/v1789099169/g8rwz6s8dvsrpytv3vbw.png",
};

const categoryItems = [
    { name: "Unstitched Three Piece", image: category1 },
    { name: "Stitched Three Piece", image: category2 },
    { name: "Saree", image: category3 },
    { name: "Dupatta", image: category4 },
    { name: "Matching Accessories", image: category5 },
];

function normalizeValue(value = "") {
    try {
        value = decodeURIComponent(value);
    } catch (error) {}

    return String(value).trim().replace(/\s+/g, " ").toLowerCase();
}

function formatPrice(price) {
    return Number(price || 0).toLocaleString("en-BD");
}

function ProductCard({ product, favorites, toggleFavorite, shareProduct }) {
    const image = product.images?.[0];
    const isFavorite = favorites.includes(product._id);

    const currentPrice =
        product.isOffer && Number(product.offerPrice) > 0
            ? product.offerPrice
            : product.price;

    const oldPrice =
        product.isOffer && Number(product.originalPrice) > 0
            ? product.originalPrice
            : 0;

    return (
        <article className="product-card">
            <div className="product-image-wrapper">
                <Link to={`/product/${product._id}`}>
                    {image ? (
                        <img
                            src={image}
                            alt={product.name}
                            className="product-image"
                            loading="lazy"
                        />
                    ) : (
                        <div className="no-product-image">
                            No Image Available
                        </div>
                    )}
                </Link>

                {product.isOffer && (
                    <span className="discount-badge">
                        -{product.discountPercentage || 0}%
                    </span>
                )}

                {product.isNewArrival && !product.isOffer && (
                    <span className="new-badge">NEW</span>
                )}

                <div className="product-actions">
                    <button
                        onClick={() => toggleFavorite(product._id)}
                        className={
                            isFavorite
                                ? "action-button favorite-active"
                                : "action-button"
                        }
                        aria-label="Add to favourites"
                    >
                        <Heart
                            size={18}
                            fill={isFavorite ? "currentColor" : "none"}
                        />
                    </button>

                    <button
                        onClick={() => shareProduct(product)}
                        className="action-button"
                        aria-label="Share product"
                    >
                        <Share2 size={17} />
                    </button>
                </div>
            </div>

            <div className="product-info">
                <p className="product-category">{product.category}</p>

                <h3>
                    <Link to={`/product/${product._id}`}>
                        {product.name}
                    </Link>
                </h3>

                <div className="product-prices">
                    <span className="current-price">
                        ৳{formatPrice(currentPrice)}
                    </span>

                    {oldPrice > 0 && (
                        <span className="old-price">
                            ৳{formatPrice(oldPrice)}
                        </span>
                    )}
                </div>

                <p className="stock-status">
                    {product.availability || "In Stock"}
                </p>

                <Link
                    to={`/product/${product._id}`}
                    className="view-details"
                >
                    VIEW DETAILS
                </Link>
            </div>
        </article>
    );
}

function ProductSection({
    title,
    subtitle,
    products,
    favorites,
    toggleFavorite,
    shareProduct,
    viewAllLink,
}) {
    if (!products.length) return null;

    return (
        <section className="home-product-section">
            <div className="home-section-heading">
                <div>
                    <h2>{title}</h2>
                    {subtitle && <p>{subtitle}</p>}
                </div>

                {viewAllLink && (
                    <Link to={viewAllLink} className="view-all-link">
                        VIEW ALL <ArrowRight size={16} />
                    </Link>
                )}
            </div>

            <div className="product-grid">
                {products.map((product) => (
                    <ProductCard
                        key={product._id}
                        product={product}
                        favorites={favorites}
                        toggleFavorite={toggleFavorite}
                        shareProduct={shareProduct}
                    />
                ))}
            </div>
        </section>
    );
}

function CuratedCollections({ collections }) {
    const curatedItems = [
        {
            title: "Dazzling Diva",
            subtitle: "Signature collection",
            name: "Pure Luxury",
            image: bannerImages.newArrival,
            collection: collections.find((item) =>
                normalizeValue(item).includes("signature")
            ),
            fallback: "/products",
        },
        {
            title: "New Arrivals",
            subtitle: "Pure Luxury",
            name: "Explore New Arrivals",
            image: bannerImages.pureKatan,
            collection: null,
            fallback: "/new-in",
        },
        {
            title: "Luxury Attires by Dazzling Diva",
            subtitle: "Pure Katan Silk",
            name: "Explore Collection",
            image: bannerImages.luxury,
            collection: collections.find((item) =>
                normalizeValue(item).includes("katan")
            ),
            fallback: "/products",
        },
    ];

    return (
        <section className="curated-section">
            <div className="curated-heading">
                <p>DISCOVER OUR WORLD</p>
                <h2>CURATED COLLECTIONS</h2>
            </div>

            <div className="curated-grid">
                {curatedItems.map((item) => (
                    <Link
                        key={item.title}
                        to={
                            item.collection
                                ? `/collections/${encodeURIComponent(item.collection)}`
                                : item.fallback
                        }
                        className="curated-card"
                    >
                        <div className="curated-image">
                            <img
                                src={item.image}
                                alt={item.name}
                                loading="lazy"
                            />

                            <div className="curated-overlay">
                                <span>{item.title}</span>
                                <h3>{item.subtitle}</h3>
                                <p>{item.name}</p>
                                <strong>
                                    EXPLORE NOW <ArrowRight size={15} />
                                </strong>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </section>
    );
}

function StoreFeatures() {
    const features = [
        {
            icon: <Sparkles size={27} />,
            title: "Exclusive Designs",
            description:
                "Distinctive collections curated for special occasions.",
        },
        {
            icon: <ShieldCheck size={27} />,
            title: "100% Authentic Products",
            description:
                "Authentic fabrics and designs, carefully selected for you.",
        },
        {
            icon: <Truck size={27} />,
            title: "Nationwide COD Delivery",
            description:
                "Cash on delivery available across Bangladesh.",
        },
        {
            icon: <PartyPopper size={27} />,
            title: "Perfect for Every Celebration",
            description:
                "Elegant styles made for parties and special occasions.",
        },
    ];

    return (
        <section className="store-features">
            <div className="home-section-heading">
                <div>
                    <h2>THE DAZZLING DIVA EXPERIENCE</h2>
                    <p>Discover what makes shopping with us special.</p>
                </div>
            </div>

            <div className="features-grid">
                {features.map((feature) => (
                    <div className="feature-card" key={feature.title}>
                        <div className="feature-icon">{feature.icon}</div>
                        <h3>{feature.title}</h3>
                        <p>{feature.description}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}

function StoreFooter() {
    return (
        <footer className="store-footer">
            <div className="footer-main">
                <div className="footer-about">
                    <Link to="/" className="footer-logo">
                        DAZZLING DIVA
                    </Link>

                    <p className="footer-tagline">
                        BEAUTY IN EVERY THREAD
                    </p>

                    <p>
                        Dazzling Diva is your destination for modern fashion
                        and lifestyle collections. Discover elegant outfits,
                        quality craftsmanship and timeless styles.
                    </p>

                    <div className="footer-socials">
                        <a
                            href="https://www.facebook.com/"
                            target="_blank"
                            rel="noreferrer"
                            aria-label="Facebook"
                        >
                            <span>f</span>
                        </a>

                        <a
                            href="https://www.instagram.com/"
                            target="_blank"
                            rel="noreferrer"
                            aria-label="Instagram"
                        >
                            <span>◎</span>
                        </a>
                    </div>
                </div>

                <div className="footer-column">
                    <h3>SHOPPING</h3>
                    <Link to="/products">All Products</Link>
                    <Link to="/new-in">New Arrival</Link>
                    <Link to="/discount-campaigns">Offers</Link>
                    <Link to="/products">Shop by Category</Link>
                </div>

                <div className="footer-column">
                    <h3>MY ACCOUNT</h3>
                    <Link to="/login">My Account</Link>
                    <Link to="/signup">Create Account</Link>
                    <Link to="/products">My Orders</Link>
                    <Link to="/products">Wishlist</Link>
                </div>

                <div className="footer-column footer-contact">
                    <h3>CONTACT US</h3>

                    <p>
                        <MapPin size={17} />
                        Tarai, Bhuapur,Tangail, Dhaka,
                        Bangladesh
                    </p>

                    <a href="mailto:dazzlingdiva.bd@gmail.com">
                        <Mail size={17} />
                        dazzlingdiva.bd@gmail.com
                    </a>

                    <a href="tel:+8801837092142">
                        <Phone size={17} />
                        +8801837092142
                    </a>
                </div>
            </div>

            <div className="footer-bottom">
                <p>© 2026 Dazzling Diva. All Rights Reserved.</p>

                <div>
                    <Link to="/terms">Terms & Conditions</Link>
                    <Link to="/privacy">Privacy Policy</Link>
                    <Link to="/refund-policy">Refund Policy</Link>
                </div>
            </div>
        </footer>
    );
}

function FloatingContact() {
    return (
        <div className="floating-contact">
            <a
                href="https://wa.me/8801837092142"
                target="_blank"
                rel="noreferrer"
                className="floating-whatsapp"
                aria-label="WhatsApp Chat"
                title="WhatsApp Chat"
            >
                <MessageCircle size={22} />
            </a>

            <a
                href="tel:+8801837092142"
                className="floating-call"
                aria-label="Call Us"
                title="Call Us"
            >
                <Phone size={21} />
            </a>

            <button
                className="floating-top"
                onClick={() =>
                    window.scrollTo({ top: 0, behavior: "smooth" })
                }
                aria-label="Back to top"
                title="Back to Top"
            >
                <ArrowUp size={21} />
            </button>
        </div>
    );
}

function Home() {
    const { categoryName, collectionName } = useParams();
    const location = useLocation();

    const isHomePage = location.pathname === "/";
    const isNewInPage = location.pathname === "/new-in";
    const isOffersPage = location.pathname === "/discount-campaigns";

    const searchQuery =
        new URLSearchParams(location.search).get("search") || "";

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

            if (seen.has(duplicateKey)) return false;

            seen.add(duplicateKey);
            return true;
        });
    }, [products]);

    const collections = useMemo(
        () => [
            ...new Set(
                uniqueProducts
                    .map((product) => product.collectionName)
                    .filter(Boolean)
            ),
        ],
        [uniqueProducts]
    );

    const newArrivals = useMemo(
        () =>
            uniqueProducts.filter(
                (product) => product.isNewArrival === true
            ),
        [uniqueProducts]
    );

    const offerProducts = useMemo(
        () =>
            uniqueProducts.filter(
                (product) => product.isOffer === true
            ),
        [uniqueProducts]
    );

    const filteredProducts = useMemo(() => {
        let result = [...uniqueProducts];

        if (isOffersPage) {
            result = result.filter(
                (product) => product.isOffer === true
            );
        }

        if (isNewInPage) {
            result = result.filter(
                (product) => product.isNewArrival === true
            );
        }

        if (categoryName) {
            result = result.filter(
                (product) =>
                    normalizeValue(product.category) ===
                    normalizeValue(categoryName)
            );
        }

        if (collectionName) {
            result = result.filter(
                (product) =>
                    normalizeValue(product.collectionName) ===
                    normalizeValue(collectionName)
            );
        }

        if (collectionFilter !== "all") {
            result = result.filter(
                (product) =>
                    product.collectionName === collectionFilter
            );
        }

        if (searchQuery.trim()) {
            const search = normalizeValue(searchQuery);

            result = result.filter((product) => {
                return (
                    normalizeValue(product.name).includes(search) ||
                    normalizeValue(product.category).includes(search) ||
                    normalizeValue(product.collectionName).includes(search)
                );
            });
        }

        if (sortBy === "price-low-high") {
            result.sort(
                (a, b) =>
                    (a.isOffer && a.offerPrice > 0
                        ? a.offerPrice
                        : a.price) -
                    (b.isOffer && b.offerPrice > 0
                        ? b.offerPrice
                        : b.price)
            );
        }

        if (sortBy === "price-high-low") {
            result.sort(
                (a, b) =>
                    (b.isOffer && b.offerPrice > 0
                        ? b.offerPrice
                        : b.price) -
                    (a.isOffer && a.offerPrice > 0
                        ? a.offerPrice
                        : a.price)
            );
        }

        if (sortBy === "name-a-z") {
            result.sort((a, b) =>
                (a.name || "").localeCompare(b.name || "")
            );
        }

        if (sortBy === "latest") {
            result.sort(
                (a, b) =>
                    new Date(b.createdAt || 0) -
                    new Date(a.createdAt || 0)
            );
        }

        return result;
    }, [
        uniqueProducts,
        isOffersPage,
        isNewInPage,
        categoryName,
        collectionName,
        collectionFilter,
        sortBy,
        searchQuery,
    ]);

    const toggleFavorite = (id) => {
        setFavorites((previous) =>
            previous.includes(id)
                ? previous.filter((item) => item !== id)
                : [...previous, id]
        );
    };

    const shareProduct = async (product) => {
        const url = `${window.location.origin}/product/${product._id}`;

        try {
            if (navigator.share) {
                await navigator.share({
                    title: product.name,
                    text: product.name,
                    url,
                });
            } else {
                await navigator.clipboard.writeText(url);
                alert("Product link copied!");
            }
        } catch (err) {
            if (err.name !== "AbortError") {
                alert("Unable to share product.");
            }
        }
    };

    const pageTitle = isOffersPage
        ? "SPECIAL OFFERS"
        : isNewInPage
            ? "NEW ARRIVALS"
            : categoryName
                ? decodeURIComponent(categoryName).toUpperCase()
                : collectionName
                    ? decodeURIComponent(collectionName).toUpperCase()
                    : searchQuery
                        ? `SEARCH: ${searchQuery.toUpperCase()}`
                        : "ALL PRODUCTS";

    if (loading) {
        return (
            <main className="products-page">
                <div className="products-message">
                    Loading products...
                </div>
            </main>
        );
    }

    if (error) {
        return (
            <main className="products-page">
                <div className="products-message error-message">
                    {error}
                    <p>Please make sure the backend server is running.</p>
                </div>
            </main>
        );
    }

    if (isHomePage) {
        return (
            <>
                <main className="home-page">
                    <section className="home-welcome">
                        <p className="home-eyebrow">
                            WELCOME TO DAZZLING DIVA
                        </p>
                        <h1>BEAUTY IN EVERY THREAD</h1>
                        <p>
                            Discover elegant traditional fashion and timeless
                            collections.
                        </p>
                    </section>

                    <section className="home-category-section">
                        <div className="home-section-heading">
                            <div>
                                <h2>SHOP BY CATEGORY</h2>
                                <p>
                                    Explore our collections by category.
                                </p>
                            </div>

                            <Link
                                to="/products"
                                className="view-all-link"
                            >
                                BROWSE ALL <ArrowRight size={16} />
                            </Link>
                        </div>

                        <div className="category-list">
                            {categoryItems.map((category) => (
                                <Link
                                    to={`/category/${encodeURIComponent(
                                        category.name
                                    )}`}
                                    className="category-item"
                                    key={category.name}
                                >
                                    <div className="category-image">
                                        <img
                                            src={category.image}
                                            alt={category.name}
                                            loading="lazy"
                                        />

                                        <span className="category-image-arrow">
                                            <ArrowRight size={19} />
                                        </span>
                                    </div>

                                    <div className="category-item-content">
                                        <h3>{category.name}</h3>
                                        <span>
                                            EXPLORE NOW
                                            <ArrowRight size={15} />
                                        </span>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </section>

                    <CuratedCollections collections={collections} />

                    <ProductSection
                        title="NEW ARRIVALS"
                        subtitle="The latest styles you'll love."
                        products={newArrivals.slice(0, 4)}
                        favorites={favorites}
                        toggleFavorite={toggleFavorite}
                        shareProduct={shareProduct}
                        viewAllLink="/new-in"
                    />

                    <section className="home-promo-image">
                        <img
                            src={bannerImages.newArrival}
                            alt="Dazzling Diva fashion collection"
                            loading="lazy"
                        />

                        <div className="home-promo-overlay">
                            <span>DISCOVER YOUR STYLE</span>
                            <h2>PERFECT FOR EVERY CELEBRATION</h2>

                            <Link to="/products">
                                EXPLORE NOW <ArrowRight size={16} />
                            </Link>
                        </div>
                    </section>

                    <ProductSection
                        title="SPECIAL OFFERS"
                        subtitle="Explore available offers and discounts."
                        products={offerProducts.slice(0, 4)}
                        favorites={favorites}
                        toggleFavorite={toggleFavorite}
                        shareProduct={shareProduct}
                        viewAllLink="/discount-campaigns"
                    />

                    <ProductSection
                        title="EXPLORE OUR CATALOG"
                        subtitle="Discover our complete product collection."
                        products={uniqueProducts.slice(0, 8)}
                        favorites={favorites}
                        toggleFavorite={toggleFavorite}
                        shareProduct={shareProduct}
                        viewAllLink="/products"
                    />

                    <section className="diva-diaries">
                        <div className="diaries-content">
                            <span>THE WORLD OF DAZZLING DIVA</span>
                            <h2>DIVA DIARIES</h2>
                            <p>
                                Discover elegant looks, beautiful collections
                                and styles for your special moments.
                            </p>
                            <Link to="/products">
                                EXPLORE OUR COLLECTIONS{" "}
                                <ArrowRight size={16} />
                            </Link>
                        </div>

                        <div className="diaries-images">
                            <img
                                src={bannerImages.signature}
                                alt="Dazzling Diva collection"
                            />
                            <img
                                src={bannerImages.luxury}
                                alt="Dazzling Diva fashion"
                            />
                        </div>
                    </section>

                    <StoreFeatures />
                </main>

                <StoreFooter />
                <FloatingContact />
            </>
        );
    }

    return (
        <>
            <main className="products-page">
                <section className="products-heading">
                    <p className="home-eyebrow">DAZZLING DIVA</p>
                    <h1>{pageTitle}</h1>

                    <p>
                        {isOffersPage
                            ? "Discover our exclusive offers and special discounts."
                            : isNewInPage
                                ? "Discover our latest arrivals."
                                : "Explore our beautiful collection."}
                    </p>
                </section>

                <section className="products-toolbar">
                    <div className="toolbar-left">
                        <button
                            className="filter-toggle"
                            onClick={() =>
                                setFilterOpen(!filterOpen)
                            }
                        >
                            {filterOpen ? (
                                <X size={17} />
                            ) : (
                                <SlidersHorizontal size={17} />
                            )}
                            {filterOpen
                                ? "CLOSE FILTER"
                                : "FILTER PRODUCTS"}
                        </button>

                        <span className="product-count">
                            Showing {filteredProducts.length} Products
                        </span>
                    </div>

                    <div className="toolbar-right">
                        <select
                            value={sortBy}
                            onChange={(e) =>
                                setSortBy(e.target.value)
                            }
                            aria-label="Sort products"
                        >
                            <option value="latest">Sort by: Latest</option>
                            <option value="price-low-high">
                                Price: Low to High
                            </option>
                            <option value="price-high-low">
                                Price: High to Low
                            </option>
                            <option value="name-a-z">Name: A to Z</option>
                        </select>

                        <button
                            className={
                                view === "grid"
                                    ? "view-button active"
                                    : "view-button"
                            }
                            onClick={() => setView("grid")}
                            aria-label="Grid view"
                        >
                            <Grid3X3 size={18} />
                        </button>

                        <button
                            className={
                                view === "list"
                                    ? "view-button active"
                                    : "view-button"
                            }
                            onClick={() => setView("list")}
                            aria-label="List view"
                        >
                            <List size={19} />
                        </button>
                    </div>
                </section>

                {filterOpen && (
                    <section className="filter-panel">
                        <div>
                            <label htmlFor="collection-filter">
                                Filter by Collection
                            </label>

                            <select
                                id="collection-filter"
                                value={collectionFilter}
                                onChange={(e) =>
                                    setCollectionFilter(e.target.value)
                                }
                            >
                                <option value="all">
                                    All Collections
                                </option>

                                {collections.map((collection) => (
                                    <option
                                        key={collection}
                                        value={collection}
                                    >
                                        {collection}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <button
                            className="clear-filter"
                            onClick={() => {
                                setCollectionFilter("all");
                                setSortBy("latest");
                            }}
                        >
                            Clear Filters
                        </button>
                    </section>
                )}

                {filteredProducts.length === 0 && (
                    <div className="products-message">
                        <ShoppingBag size={35} />
                        <h2>No Products Found</h2>
                        <p>
                            There are no products available in this section.
                        </p>
                    </div>
                )}

                {filteredProducts.length > 0 && (
                    <section
                        className={`product-grid ${
                            view === "list" ? "list-view" : ""
                        }`}
                    >
                        {filteredProducts.map((product) => (
                            <ProductCard
                                key={product._id}
                                product={product}
                                favorites={favorites}
                                toggleFavorite={toggleFavorite}
                                shareProduct={shareProduct}
                            />
                        ))}
                    </section>
                )}
            </main>

            <StoreFooter />
            <FloatingContact />
        </>
    );
}

export default Home;
