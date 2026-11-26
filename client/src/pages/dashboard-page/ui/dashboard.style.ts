import styled from "styled-components";

export const Page = styled.main`
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: 100%; 
    min-width: 0; 
    padding: 34px 38px 48px;
    @media (max-width: 760px) 
    { padding: 24px 16px 32px; }
`;



export const StatBox = styled.div`
    background: white;
    border-radius: 10px;
    position: relative;
    border: 1px solid ${({theme}) => theme.borderColor};
    padding: 20px !important;
`;
export const StatTop = styled.div`
    display: flex; 
    justify-content: space-between; 
    align-items: center; 
    margin-bottom: 18px;`;
export const IconTile = styled.div<{ $tone: string }>`
    width: 43px; height: 43px; 
    border-radius: 12px; 
    display: grid; place-items: center;
    background: ${({ $tone }) => `${$tone}18`}; 
    color: ${({ $tone }) => $tone}; 
    font-size: 20px;
`;
export const StatValue = styled.div`
    font-size: 26px; 
    font-weight: 750; 
    letter-spacing: -.8px; 
    color: #344767; 
    line-height: 1.2; 
    overflow-wrap: anywhere;
`;
export const StatLabel = styled.div`
    font-size: 12px; 
    color: #858b9a; 
    font-weight: 600; 
    margin-bottom: 7px;
`;


export const SectionTitle = styled.div`
    font-size: 15px; 
    font-weight: 700; 
    color: #303648;`;
export const SectionSub = styled.div`
    font-size: 12px; 
    color: #9298a6; 
    margin-top: 4px;`;
export const CategoryRow = styled.li`
    display: grid; 
    grid-template-columns: minmax(100px, 1fr) minmax(90px, 2fr) 45px; 
    padding: 14px 0;
    align-items: center; 
`;
export const Track = styled.div`
    height: 8px; 
    border-radius: 20px; 
    background: #eff1f6; 
    overflow: hidden;
`;
export const Bar = styled.div<{ $width: number; $index: number }>`
  width: ${({ $width }) => `${$width}%`}; height: 100%; border-radius: inherit;
  background: ${({ $index }) => ['#5e72e4', '#2dce89', '#11cdef', '#fb6340', '#8965e0'][$index % 5]};
`;
export const ListRow = styled.li`display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 12px; align-items: center; padding: 14px 0; border-bottom: 1px solid #f0f1f5; &:last-child { border-bottom: 0; }`;
export const ProductMeta = styled.div`font-size: 11px; color: #969baa; margin-top: 4px;`;
export const Warning = styled.div`display: flex; align-items: center; gap: 8px; color: #c17b24; font-size: 12px; margin-top: 16px; padding: 11px 12px; background: #fff8eb; border-radius: 9px;`;