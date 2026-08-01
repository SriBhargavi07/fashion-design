import { Link } from "react-router-dom";

function FashionCard({ collection, isFavorite = false, onToggleFavorite }) {
  const { id, name, category, price, image, description } = collection;

  return (
    <div className="fashion-card">
      <div className="card-img-wrapper">
        <img src={image} alt={name} loading="lazy" />
        <span className="card-badge">{category}</span>
        <button
          className={`card-fav-btn ${isFavorite ? "active" : ""}`}
          onClick={(e) => {
            e.preventDefault();
            onToggleFavorite(collection);
          }}
          title={isFavorite ? "Remove from Favorites" : "Add to Favorites"}
        >
          {isFavorite ? "♥" : "♡"}
        </button>
      </div>

      <div className="card-body">
        <h3 className="card-title">{name}</h3>
        <p className="card-desc">{description}</p>

        <div className="card-meta">
          <span className="card-price">{price}</span>
          <Link to={`/collections/${id}`} className="card-action-link">
            View Details &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
}

export default FashionCard;
