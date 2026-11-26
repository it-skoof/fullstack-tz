import type {ReactNode } from 'react'
import { Eyebrow, Header } from './style'
import { Flex, Heading, Text } from '@radix-ui/themes'

export const PageHeader = ({
    eyebrow,
    title,
    desc,
    actions
}: {
    eyebrow?: string
    title: string
    desc?: string,
    actions?: ReactNode
}) => {
  return (
    <Header>
        <div>
            {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
            <Heading size="7" mt="2">{title}</Heading>
            <Text color="gray" size="2" mt="1">{desc}</Text>
        </div>
        <Flex>
            {actions}
        </Flex>
    </Header>
  )
}
