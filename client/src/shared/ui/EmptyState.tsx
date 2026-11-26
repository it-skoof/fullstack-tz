import { Flex, Text } from '@radix-ui/themes';

export function EmptyState({ children }: { children: string }) {
  return (
    <Flex align="center" justify="center" py="8">
      <Text color="gray" size="2">{children}</Text>
    </Flex>
  );
}
