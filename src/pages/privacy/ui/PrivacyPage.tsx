import { Box, Card, Container, Heading, IconButton, Section, Text } from '@radix-ui/themes';
import { Moon, Sun } from 'lucide-react';
import { Link } from 'react-router-dom';

import { ROUTES } from '../../../app/routes';
import { useTheme } from '../../../shared/hooks/useThemeMode';

export default function PrivacyPage() {
  const { theme, toggle } = useTheme();

  return (
    <>
      <Container size="2" py="6" mx={{ initial: '4', sm: '0' }}>
        <Card size="3">
          <Box mt="4">
            <Link to={ROUTES.SHOWS}>← Back to main page</Link>
          </Box>
          <Section>
            <Heading size="8" mb="4">
              Privacy Policy
            </Heading>
            <Box mb="6">
              <Heading size="5" mb="2" mt="5">
                1. Introduction
              </Heading>
              <Text as="p" mb="3">
                We are committed to protecting your privacy. This Privacy Policy explains how we
                collect, use, disclose, and safeguard your information when you visit our platform.
              </Text>
            </Box>

            <Box mb="6">
              <Heading size="5" mb="2" mt="5">
                2. Information We Collect
              </Heading>
              <Text as="p" mb="3">
                We may collect information about you in a variety of ways. The information we may
                collect on the Site includes:
              </Text>
              <Text as="div" ml="4" mb="3">
                <Text as="p" mb="2">
                  • Personal Data: Name, email address, and other identifying information
                </Text>
                <Text as="p" mb="2">
                  • Device Information: Device type, operating system, and unique device identifiers
                </Text>
                <Text as="p" mb="2">
                  • Usage Data: Pages visited, time spent, and interaction patterns
                </Text>
              </Text>
            </Box>

            <Box mb="6">
              <Heading size="5" mb="2" mt="5">
                3. Use of Your Information
              </Heading>
              <Text as="p" mb="3">
                Having accurate information about you permits us to provide you with a smooth,
                efficient, and customized experience. Specifically, we may use information collected
                about you via the Site to:
              </Text>
              <Text as="div" ml="4" mb="3">
                <Text as="p" mb="2">
                  • Create and manage your account
                </Text>
                <Text as="p" mb="2">
                  • Process your transactions and provide customer service
                </Text>
                <Text as="p" mb="2">
                  • Email you regarding your account or order
                </Text>
                <Text as="p" mb="2">
                  • Improve our website and services
                </Text>
              </Text>
            </Box>

            <Box mb="6">
              <Heading size="5" mb="2" mt="5">
                4. Security of Your Information
              </Heading>
              <Text as="p" mb="3">
                We use administrative, technical, and physical security measures to protect your
                personal information. However, no method of transmission over the Internet or
                electronic storage is 100% secure.
              </Text>
            </Box>

            <Box mb="6">
              <Heading size="5" mb="2" mt="5">
                5. Contact Us
              </Heading>
              <Text as="p" mb="3">
                If you have questions or comments about this Privacy Policy, please contact us at
                privacy@example.com.
              </Text>
            </Box>

            <Box mt="8">
              <Link to={ROUTES.SHOWS}>← Back to main page</Link>
            </Box>
          </Section>
        </Card>
      </Container>
      <Box
        position="fixed"
        bottom={{ initial: '1rem', sm: '2rem' }}
        right={{ initial: '1rem', sm: '2rem' }}
      >
        <IconButton
          onClick={toggle}
          aria-label="Toggle theme"
          variant="solid"
          size="4"
          style={{
            boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
          }}
        >
          {theme === 'light' ? <Moon size={24} /> : <Sun size={24} />}
        </IconButton>
      </Box>
    </>
  );
}
