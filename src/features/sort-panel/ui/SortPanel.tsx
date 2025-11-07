import { Flex, Select } from '@radix-ui/themes';
import { useCallback } from 'react';
import { useSortByFilter } from '../../../shared/providers/SortByFilterProvider';
import { SortBy, type SortByFilter } from '../enums/SortByEnum';

export default function SortPanel() {
  const { sortFilter, setSortFilter } = useSortByFilter();

  const handleOnSelect = useCallback(
    (sortBy: string) => {
      setSortFilter(sortBy as SortByFilter);
    },
    [setSortFilter]
  );

  return (
    <Flex justify="end">
      <Select.Root value={sortFilter} onValueChange={(val: string) => handleOnSelect(val)}>
        <Select.Trigger />
        <Select.Content>
          <Select.Group>
            {Object.entries(SortBy).map(([key, value]) => (
              <Select.Item key={key} value={value}>
                {value}
              </Select.Item>
            ))}
          </Select.Group>
        </Select.Content>
      </Select.Root>
    </Flex>
  );
}
