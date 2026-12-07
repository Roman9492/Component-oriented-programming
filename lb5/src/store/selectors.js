
export const selectFilters = (state) => state.filters
export const selectSetFilter = (state) => state.setFilter
export const selectResetFilters = (state) => state.resetFilters

export const selectTheme = (state) => state.theme
export const selectToggleTheme = (state) => state.toggleTheme

export const selectIsFavorite = (id) => (state) =>
  state.favoriteIds.includes(id)
export const selectToggleFavorite = (state) => state.toggleFavorite

export const selectChartType = (state) => state.chartType
export const selectSetChartType = (state) => state.setChartType
