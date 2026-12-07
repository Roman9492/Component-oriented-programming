import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { createFiltersSlice } from './slices/filtersSlice'
import { createThemeSlice } from './slices/themeSlice'
import { createFavoritesSlice } from './slices/favoritesSlice'
import { createChartSlice } from './slices/chartSlice'

export const useDashboardStore = create(
  persist(
    (set) => ({
      ...createFiltersSlice(set),
      ...createThemeSlice(set),
      ...createFavoritesSlice(set),
      ...createChartSlice(set),
    }),
    {
      name: 'earthquake-dashboard',
      partialize: (state) => ({
        theme: state.theme,
        favoriteIds: state.favoriteIds,
        chartType: state.chartType,
      }),
    }
  )
)
