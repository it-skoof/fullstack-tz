import { Flex, Spinner, Text } from '@radix-ui/themes';

export function PageLoader() {
  return (
    <Flex align="center" justify="center" gap="2" py="8">
      <Spinner />
      <Text color="gray" size="2">Загрузка данных…</Text>
    </Flex>
  );
}
