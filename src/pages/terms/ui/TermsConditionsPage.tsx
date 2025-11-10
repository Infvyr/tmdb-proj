import { Box, Card, Container, Heading, IconButton, Section, Text } from '@radix-ui/themes';
import { Moon, Sun } from 'lucide-react';
import { Link } from 'react-router-dom';

import { ROUTES } from '../../../app/routes';
import { useTheme } from '../../../shared/hooks/useThemeMode';

export default function TermsConditionsPage() {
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
              Terms and Conditions
            </Heading>
            <Box mb="6">
              <Heading size="5" mb="2" mt="5">
                1. Acceptance of Terms
              </Heading>
              <Text as="p" mb="3">
                By accessing and using this website, you accept and agree to be bound by the terms
                and provision of this agreement. If you do not agree to abide by the above, please
                do not use this service.
              </Text>
            </Box>

            <Box mb="6">
              <Heading size="5" mb="2" mt="5">
                2. License of Use
              </Heading>
              <Text as="p" mb="3">
                Permission is granted to temporarily download one copy of the materials (information
                or software) on our website for personal, non-commercial transitory viewing only.
                This is the grant of a license, not a transfer of title, and under this license you
                may not:
              </Text>
              <Text as="div" ml="4" mb="3">
                <Text as="p" mb="2">
                  • Modify or copy the materials
                </Text>
                <Text as="p" mb="2">
                  • Use the materials for any commercial purpose or for any public display
                </Text>
                <Text as="p" mb="2">
                  • Attempt to decompile or reverse engineer any software contained on the website
                </Text>
                <Text as="p" mb="2">
                  • Transfer the materials to another person or "mirror" the materials on any other
                  server
                </Text>
              </Text>
            </Box>

            <Box mb="6">
              <Heading size="5" mb="2" mt="5">
                3. Disclaimer
              </Heading>
              <Text as="p" mb="3">
                The materials on our website are provided on an 'as is' basis. We make no
                warranties, expressed or implied, and hereby disclaim and negate all other
                warranties including, without limitation, implied warranties or conditions of
                merchantability, fitness for a particular purpose, or non-infringement of
                intellectual property or other violation of rights.
              </Text>
            </Box>

            <Box mb="6">
              <Heading size="5" mb="2" mt="5">
                4. Limitations
              </Heading>
              <Text as="p" mb="3">
                In no event shall our company or its suppliers be liable for any damages (including,
                without limitation, damages for loss of data or profit, or due to business
                interruption) arising out of the use or inability to use the materials on our
                website.
              </Text>
            </Box>

            <Box mb="6">
              <Heading size="5" mb="2" mt="5">
                5. Accuracy of Materials
              </Heading>
              <Text as="p" mb="3">
                The materials appearing on our website could include technical, typographical, or
                photographic errors. We do not warrant that any of the materials on our website are
                accurate, complete, or current. We may make changes to the materials contained on
                our website at any time without notice.
              </Text>
            </Box>

            <Box mb="6">
              <Heading size="5" mb="2" mt="5">
                6. Links
              </Heading>
              <Text as="p" mb="3">
                We have not reviewed all of the sites linked to our website and are not responsible
                for the contents of any such linked site. The inclusion of any link does not imply
                endorsement by us of the site. Use of any such linked website is at the user's own
                risk.
              </Text>
            </Box>

            <Box mb="6">
              <Heading size="5" mb="2" mt="5">
                7. Modifications
              </Heading>
              <Text as="p" mb="3">
                We may revise these terms of service for our website at any time without notice. By
                using this website, you are agreeing to be bound by the then current version of
                these terms of service.
              </Text>
            </Box>

            <Box mb="6">
              <Heading size="5" mb="2" mt="5">
                8. Governing Law
              </Heading>
              <Text as="p" mb="3">
                These terms and conditions are governed by and construed in accordance with the laws
                of the jurisdiction in which we operate, and you irrevocably submit to the exclusive
                jurisdiction of the courts in that location.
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
