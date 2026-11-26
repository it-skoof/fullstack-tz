import { type ReactNode } from 'react'
import { ListWrap, StyledList } from './style'
import { Flex, Heading, Text } from '@radix-ui/themes'


export const List = ({children, title, desc, icon} : {children: ReactNode, title: string, desc?: string, icon?: ReactNode}) => {
  return (
    <ListWrap>
        <Flex align="start" justify="between">
            <div>
                <Heading as="h3">{title}</Heading>
                {desc && <Text size="1" color="gray">{desc}</Text>}
            </div>
            {Boolean(icon) && icon}
        </Flex>
        <StyledList>
            {children}
        </StyledList>
    </ListWrap>)
    
}
