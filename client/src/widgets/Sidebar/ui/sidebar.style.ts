import { NavLink } from "react-router";
import styled from "styled-components";

export const Sidebar = styled.aside`
  position: sticky; 
  top: 0; 
  height: 100vh; 
  width: ${({ theme }) => theme.sidebarWidth}; 
  padding: 26px 16px;
  background: ${({ theme }) => theme.sideBarColor}; 
  color: #fff; flex: 0 0 ${({ theme }) => theme.sidebarWidth};
  box-shadow: 0 0 24px rgba(52, 71, 103, .12); 
  z-index: 3;
  @media (max-width: 760px) { 
    width: 68px; 
    flex-basis: 68px; 
    padding: 22px 9px; 
  }
`;
export const Brand = styled.div`
  display: flex; 
  align-items: center; 
  gap: 10px; 
  padding: 0 10px 34px; 

  font-size: 18px;
  font-weight: 750; letter-spacing: -.5px;
  @media (max-width: 760px) { justify-content: center; padding: 0 0 30px; }
`;
export const BrandMark = styled.span`
  display: grid; 
  width: 30px; 
  height: 30px; 
  place-items: center; 
  border-radius: 9px;
  background: ${({ theme }) => theme.primaryColor}; 
  font-size: 15px; 
  flex: 0 0 auto;
`;
export const NavButton = styled(NavLink)`
  display: flex;
  width: 100%; 
  align-items: center; 
  gap: 12px; 
  padding: 11px 12px; border: 0;
  border-radius: 9px; cursor: pointer; text-align: left; font: inherit;
  background: transparent;
  color: rgba(255,255,255,.68);
  font-weight: 500;
  &.active{
    background: rgba(255,255,255,.13);
    color: white;
    font-weight: 650;
  }
  transition: background .15s ease;
  &:hover { background: rgba(255,255,255,.1); color: #fff; }
  svg { font-size: 17px; flex: 0 0 auto; }
  @media (max-width: 760px) { justify-content: center; padding: 12px 0; }
`;
export const NavLabel = styled.span`@media (max-width: 760px) { display: none; }`;





