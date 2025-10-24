import { Link } from 'react-router-dom';
import { ROUTES } from '../../../app/routes';

export default function Header() {
  return (
    <nav>
      <ul>
        <li>
          <Link to={ROUTES.PRODUCTS}>Products</Link>
        </li>
        <li>
          <Link to={ROUTES.PRODUCT_DETAILS(123)}>Product</Link>
        </li>
      </ul>
    </nav>
  );
}
