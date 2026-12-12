
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ShoppingBag,
  MessageCircle,
  Minus,
  Plus,
  ArrowLeft,
  Tag,
} from "lucide-react";
import "./ProductDetails.css";

function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `http://localhost:5000/api/products/${id}`
        );

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(data.message || "Product not found.");
        }

        setProduct(data.product);
        setSelectedImage(data.product.images?.[0] || "");
        setQuantity(1);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const isOffer =
    product?.isOffer === true &&
    Number(product?.offerPrice) > 0;

  const currentPrice = isOffer
    ? Number(product.offerPrice)
    : Number(product?.price || 0);

  const originalPrice = isOffer
    ? Number(product.originalPrice || product.price)
    : Number(product?.price || 0);

  const totalPrice = currentPrice * quantity;

  const handleWhatsAppOrder = () => {
    if (!product) return;

    const message = `
Hello Dazzling Diva!

I want to order this product.

Product: ${product.name}
SKU: ${product.sku}
${isOffer ? `Original Price: ৳${originalPrice.toLocaleString("en-BD")}` : ""}
${isOffer ? `Discount: ${product.discountPercentage}%` : ""}
Unit Price: ৳${currentPrice.toLocaleString("en-BD")}
Quantity: ${quantity}
Total: ৳${totalPrice.toLocaleString("en-BD")}

Product Link: ${window.location.href}

Please confirm my order.
`;

    const whatsappUrl = product.whatsappUrl
      ? `${product.whatsappUrl}${product.whatsappUrl.includes("?") ? "&" : "?"}text=${encodeURIComponent(message)}`
      : `https://wa.me/?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  if (loading) {
    return <div className="details-message">Loading product...</div>;
  }

  if (error || !product) {
    return (
      <div className="details-message">
        {error || "Product not found."}
        <p>
          <Link to="/">Back to Home</Link>
        </p>
      </div>
    );
  }

  const fabricDetails = product.productDetails || {};

  return (
    <main className="details-page">
      <div className="details-breadcrumb">
        <Link to="/">Home</Link> / {product.category} / {product.name}
      </div>

      <div className="details-container">
        <div className="details-gallery">
          <div className="main-product-image">
            {selectedImage ? (
              <img src={selectedImage} alt={product.name} />
            ) : (
              <div className="no-image">No Image Available</div>
            )}

            {isOffer && (
              <span className="details-discount-badge">
                <Tag size={14} />
                {product.discountPercentage}% OFF
              </span>
            )}
          </div>

          <div className="thumbnail-list">
            {product.images?.map((image, index) => (
              <button
                key={index}
                className={
                  selectedImage === image
                    ? "thumbnail active"
                    : "thumbnail"
                }
                onClick={() => setSelectedImage(image)}
              >
                <img
                  src={image}
                  alt={`${product.name} ${index + 1}`}
                />
              </button>
            ))}
          </div>
        </div>

        <div className="details-info">
          <h1>{product.name}</h1>

          <div className="details-price-area">
            <p className="details-price">
              ৳{currentPrice.toLocaleString("en-BD")}
            </p>

            {isOffer && (
              <>
                <p className="details-original-price">
                  ৳{originalPrice.toLocaleString("en-BD")}
                </p>

                <span className="details-saving">
                  Save ৳{(originalPrice - currentPrice).toLocaleString("en-BD")}
                </span>
              </>
            )}
          </div>

          {isOffer && (
            <p className="offer-description">
              Special Offer - Get {product.discountPercentage}% Discount!
            </p>
          )}

          <div className="details-meta">
            <p>
              <strong>SKU:</strong> {product.sku}
            </p>

            <p>
              <strong>Availability:</strong>{" "}
              {product.availability}
            </p>

            <p>
              <strong>Category:</strong> {product.category}
            </p>

            {product.collectionName && (
              <p>
                <strong>Collection:</strong> {product.collectionName}
              </p>
            )}

            {product.color && (
              <p>
                <strong>Color:</strong> {product.color}
              </p>
            )}
          </div>

          {product.description && (
            <div className="details-description">
              <h3>Description</h3>
              <p>{product.description}</p>
            </div>
          )}

          <div className="fabric-details">
            <h3>Product Details</h3>

            {["top", "dupatta", "bottom"].map((part) => {
              const item = fabricDetails[part];

              if (!item || (!item.fabric && !item.details)) {
                return null;
              }

              return (
                <div className="fabric-item" key={part}>
                  <h4>
                    {part.charAt(0).toUpperCase() + part.slice(1)}
                  </h4>

                  {item.fabric && (
                    <p>
                      <strong>Fabric:</strong> {item.fabric}
                    </p>
                  )}

                  {item.details && <p>{item.details}</p>}
                </div>
              );
            })}
          </div>

          {product.perfectFor?.length > 0 && (
            <div className="perfect-for">
              <h3>Perfect For</h3>

              <ul>
                {product.perfectFor.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          {product.signature && (
            <p className="product-signature">
              {product.signature}
            </p>
          )}

          {product.colorNote && (
            <p className="product-color-note">
              {product.colorNote}
            </p>
          )}

          <div className="quantity-section">
            <h3>Quantity</h3>

            <div className="quantity-control">
              <button
                onClick={() =>
                  setQuantity((previous) => Math.max(1, previous - 1))
                }
                aria-label="Decrease quantity"
              >
                <Minus size={17} />
              </button>

              <span>{quantity}</span>

              <button
                onClick={() =>
                  setQuantity((previous) => previous + 1)
                }
                aria-label="Increase quantity"
              >
                <Plus size={17} />
              </button>
            </div>
          </div>

          <div className="order-total">
            <strong>Total Price:</strong>

            <span>
              ৳{totalPrice.toLocaleString("en-BD")}
            </span>
          </div>

          <div className="order-buttons">
            <button
              className="details-order-button"
              onClick={handleWhatsAppOrder}
              disabled={product.availability === "Out of Stock"}
            >
              <ShoppingBag size={19} />
              ORDER NOW
            </button>

            <button
              className="details-whatsapp-button"
              onClick={handleWhatsAppOrder}
              disabled={product.availability === "Out of Stock"}
            >
              <MessageCircle size={19} />
              ORDER VIA WHATSAPP
            </button>
          </div>

          <Link to="/" className="back-products">
            <ArrowLeft size={17} />
            Continue Shopping
          </Link>
        </div>
      </div>
    </main>
  );
}

export default ProductDetails;
