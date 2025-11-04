import { Container, Flex, Spinner, Text } from '@radix-ui/themes';
import { useTheme } from '../../shared/hooks/useThemeMode';

export default function PageLoading() {
  const { theme } = useTheme();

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
          <Spinner size="3" style={{ color: `${theme === 'light' ? 'black' : 'white'}` }} />
          <Text size="4" color="green">
            Loading...
          </Text>
        </Flex>
      </Flex>
    </Container>
  );
}
