import { Container, Heading, Section } from '@radix-ui/themes';
import { Link } from 'react-router-dom';
import { ROUTES } from '../../../app/routes';
import { ProductsLists } from '../../../features/products/ProductsLists';

export default function ProductsPage() {
  // use(delayPromise(5 * 60 * 1000));

  return (
    <Section size="2">
      <Container size="4">
        <Heading>Products Page</Heading>
        <Link to={ROUTES.PRODUCT_DETAILS(123)}>Navigate to product page</Link>

        <ProductsLists />
      </Container>
    </Section>
  );
}
