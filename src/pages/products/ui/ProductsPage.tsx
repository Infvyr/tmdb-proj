import { Link } from 'react-router-dom';
import { ROUTES } from '../../../app/routes';

export default function ProductsPage() {
  return (
    <section>
      <h1>Products Page</h1>
      <Link to={ROUTES.PRODUCT_DETAILS(123)}>Navigate to product page</Link>
    </section>
  );
}
