import { Badge, Text, type BadgeProps } from '@radix-ui/themes'
import {IconTile, StatLabel, StatTop, StatValue, StatBox as Wrap} from './dashboard.style'
import type { IconType } from 'react-icons/lib'

export const StatCard = ({icon: Icon, badgeColor, label, value, desc, tone, top}: {
    tone: '#fb6340' | '#5e72e4' | '#2dce89' | '#11cdef',
    icon: IconType, 
    badgeColor: BadgeProps['color'],
    top?: string
    label: string, 
    value: number | string,
    desc?: string 

}) => {
  return (
    <Wrap>
        <StatTop><IconTile $tone={tone}><Icon /></IconTile><Badge color={badgeColor} variant="soft">{top}</Badge></StatTop>
        <StatLabel>{label}</StatLabel><StatValue>{value}</StatValue>
        {desc && <Text color="gray" size="1">{desc}</Text>}
    </Wrap>
  )
}
