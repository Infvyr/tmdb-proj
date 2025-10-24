import { Link } from 'react-router-dom';
import { ROUTES } from '../../../app/routes';

export default function Footer() {
  return (
    <footer>
      <ul>
        <li>
          <Link to={ROUTES.TERMS_AND_CONDITIONS}>Terms & conditions</Link>
        </li>
        <li>
          <p>Privacy police</p>
        </li>
      </ul>
    </footer>
  );
}
