import { Link } from 'react-router-dom';
import { ROUTES } from '../../../app/routes';

export default function TermsConditionsPage() {
  return (
    <section>
      <h1>Terms and conditions Page</h1>
      <Link to={ROUTES.PRODUCTS}>Go home</Link>
    </section>
  );
}
