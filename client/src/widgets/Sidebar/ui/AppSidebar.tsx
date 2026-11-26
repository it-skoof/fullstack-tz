import { Box, Flex, Text } from '@radix-ui/themes';
import { LuChartNoAxesCombined, LuPackage } from 'react-icons/lu';
import { Brand, BrandMark, NavButton, NavLabel, Sidebar } from './sidebar.style';





export function AppSidebar() {
  return (
    <>
      <Sidebar>
        <Brand><BrandMark>о</BrandMark><NavLabel>опора</NavLabel></Brand>
        <Box mb="2" px="2"><Text size="1" weight="bold"><NavLabel>РАБОЧЕЕ ПРОСТРАНСТВО</NavLabel></Text></Box>
        <Flex direction="column" gap="1">

          <NavButton to='/'>
            <LuChartNoAxesCombined /><NavLabel>Дашборд</NavLabel>
          </NavButton>
          <NavButton to='/products'>
            <LuPackage /><NavLabel>Товары</NavLabel>
          </NavButton>


          
        </Flex>
      </Sidebar>

    </>
  );
}
