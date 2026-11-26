import { AppSidebar } from '@/widgets/Sidebar';
import { Flex } from '@radix-ui/themes';
import { Outlet } from 'react-router';
import styled from 'styled-components';

const LayoutWrap = styled(Flex)`
  min-height: 100vh; background: ${({ theme }) => theme.pageBg};
`;


export const Layout = () => {
  return (

    <LayoutWrap direction="row" gap="0">
        <AppSidebar/>
        <Outlet/>
    </LayoutWrap>
  )
}
