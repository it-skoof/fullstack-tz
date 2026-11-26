import {Select as Radix, Skeleton} from '@radix-ui/themes'
interface Props {
  value: string | number
  items: {value: string, label: string}[]
  onChange: (value: string) => void
  defaultValue?: string
  placeholder: string
  loading?: boolean
}
export const Select = ({value, items, onChange, defaultValue, placeholder, loading} : Props) => {
  if(loading){

    return <Skeleton width={"132px"} height={"32px"} loading/>
  }
  
  return (
    <Radix.Root
      value={String(value)}
      onValueChange={onChange}>
      <Radix.Trigger placeholder={placeholder} />
      <Radix.Content>
        {defaultValue && <Radix.Item value={defaultValue}>{placeholder}</Radix.Item>}
        {items?.map((item) => (
          <Radix.Item key={item.value} value={String(item.value)}>{item.label}</Radix.Item>
        ))}
      </Radix.Content>
    </Radix.Root>
  )
}
