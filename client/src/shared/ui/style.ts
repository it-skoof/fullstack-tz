import { Flex } from "@radix-ui/themes";
import styled from "styled-components";

export const Header = styled.header`
  display: flex; 
  justify-content: space-between; 
  align-items: flex-start; 
  gap: 18px; 
  margin-bottom: 28px;
  @media (max-width: 560px) { flex-direction: column; align-items: stretch; }
`;
export const Eyebrow = styled.div`font-size: 11px; font-weight: 700; letter-spacing: 1.2px; color: #8b90a0;`;


export const ListWrap = styled(Flex).attrs({direction: 'column'})`
    background: white;
    padding: 22px;
    border-radius: 10px;
    border: 1px solid ${p => p.theme.borderColor};
    h3{
        font-size: 15px
    }
    p{
        font-size: 12px; color: #9298a6; margin-top: 4px;
    }
`
export const StyledList = styled.ul`
    list-style: none;
    padding: 0;
    & > li:not(:last-child){
        border-bottom: 1px solid ${({theme}) => theme.borderColor};
    }

`