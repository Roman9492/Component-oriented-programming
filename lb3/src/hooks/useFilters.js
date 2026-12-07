import { useForm, useWatch } from 'react-hook-form'
import { defaultFilters } from '../data/filterOptions'

export function useFilters() {
  const { control, reset } = useForm({ defaultValues: defaultFilters })
  const values = useWatch({ control })

  const resetFilters = () => reset(defaultFilters)

  return { control, values, resetFilters }
}
