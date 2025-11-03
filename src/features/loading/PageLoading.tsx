import { Container, Flex, Spinner, Text } from '@radix-ui/themes';

export default function PageLoading() {
  return (
    <Container minWidth="100%" minHeight="100%" position="fixed" inset="0" p="0">
      <Flex
        align="center"
        justify="center"
        minHeight="100%"
        style={{
          backgroundColor: 'color(srgb-linear 0 0 0 / 0.15)',
        }}
      >
        <Flex align="center" justify="center" gapY="1" direction="column">
          <Spinner size="3" style={{ color: 'black' }} />
          <Text size="4" color="mint">
            Loading...
          </Text>
        </Flex>
      </Flex>
    </Container>
  );
}
