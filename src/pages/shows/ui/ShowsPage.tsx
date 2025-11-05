import { Container, Heading, Section } from '@radix-ui/themes';
import { ShowsList } from '../../../features/shows/ui/ShowsList';

export default function ShowsPage() {
  // use(delayPromise(5 * 60 * 1000));

  return (
    <Section size="2">
      <Container size="4">
        <Heading>Shows Page</Heading>
        <ShowsList />
      </Container>
    </Section>
  );
}
