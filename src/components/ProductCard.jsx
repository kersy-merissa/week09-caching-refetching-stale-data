import { Link } from 'react-router';
import FavouriteButton from './FavouriteButton';

export default function ProductCard({ product }) {
  return (
    <li className="card">
      <Link to={`/products/${product.id}`}>
        <img src={product.thumbnail} alt={product.title} width="150" height="150" />
        <h3>{product.title}</h3>
      </Link>
      <p>
        ${product.price} <FavouriteButton product={product} />
      </p>
    </li>
  );
}