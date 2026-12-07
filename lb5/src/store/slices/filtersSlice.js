import { defaultFilters } from '../../data/filterOptions'

// Slice активних фільтрів. Усі оновлення імутабельні: створюємо новий об'єкт filters
export const createFiltersSlice = (set) => ({
  filters: defaultFilters,
  setFilter: (name, value) =>
    set((state) => ({ filters: { ...state.filters, [name]: value } })),
  resetFilters: () => set({ filters: defaultFilters }),
})
