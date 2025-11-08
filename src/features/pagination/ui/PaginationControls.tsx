import { Box, Button, Flex, Text } from '@radix-ui/themes';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import React from 'react';

import { usePagination } from '../hooks/usePagination';

interface PaginationControlsProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  isDisabled?: boolean;
}

const PaginationControls: React.FC<PaginationControlsProps> = ({
  currentPage,
  totalPages,
  onPageChange,
  isDisabled = false,
}) => {
  const { pageNumbers, canGoToPrevious, canGoToNext, shouldShowPagination } = usePagination({
    currentPage,
    totalPages,
  });

  if (!shouldShowPagination) {
    return null;
  }

  const handlePrevious = () => {
    if (canGoToPrevious && !isDisabled) {
      onPageChange(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (canGoToNext && !isDisabled) {
      onPageChange(currentPage + 1);
    }
  };

  return (
    <Flex
      direction={{ initial: 'column', md: 'row' }}
      gap="3"
      align={{ initial: 'center', md: 'center' }}
      justify="center"
      my="6"
      px="4"
    >
      <Box
        mb={{ initial: '2', md: '0' }}
        style={{ display: 'flex', alignItems: 'center', order: -1 }}
      >
        <Text size="1" color="gray" weight="medium">
          Page {currentPage} of {totalPages}
        </Text>
      </Box>

      <Flex gap="2" justify="center" align="center" wrap="wrap">
        <Button
          onClick={handlePrevious}
          disabled={currentPage === 1 || isDisabled}
          variant="soft"
          size="2"
        >
          <ChevronLeft size={16} />
        </Button>

        {pageNumbers.map((page, index) => {
          if (page === '...') {
            return (
              <Box key={`ellipsis-${index}`} px="2">
                <Text size="2" weight="bold" color="gray">
                  …
                </Text>
              </Box>
            );
          }

          const isCurrentPage = page === currentPage;

          return (
            <Button
              key={page}
              onClick={() => {
                if (!isDisabled) {
                  onPageChange(page as number);
                }
              }}
              variant={isCurrentPage ? 'solid' : 'soft'}
              size="2"
              disabled={isDisabled}
              style={{
                minWidth: '40px',
              }}
            >
              {page}
            </Button>
          );
        })}

        <Button
          onClick={handleNext}
          disabled={currentPage === totalPages || isDisabled}
          variant="soft"
          size="2"
        >
          <ChevronRight size={16} />
        </Button>
      </Flex>
    </Flex>
  );
};

export default PaginationControls;
