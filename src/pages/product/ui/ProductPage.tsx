import { Link } from 'react-router-dom';
import { ROUTES } from '../../../app/routes';

export default function ProductPage() {
  return (
    <section>
      <h1>Product Page</h1>
      <Link to={ROUTES.PRODUCTS}>Navigate to products page</Link>
    </section>
  );
}
