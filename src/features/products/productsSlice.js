import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'

const initialState = {
  items: [],
  total: 0,
  limit: 12,
  skip: 0,
  category: 'all',
  status: 'idle',
  error: null,
  categories: [],
  categoriesStatus: 'idle',
  categoriesError: null,
}

export const fetchCategories = createAsyncThunk(
  'products/fetchCategories',
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch('https://dummyjson.com/products/categories')
      if (!response.ok) {
        return rejectWithValue('Unable to load categories')
      }
      return await response.json()
    } catch (error) {
      return rejectWithValue(error?.message || 'Unable to load categories')
    }
  },
)

export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async ({ category, limit, skip }, { rejectWithValue }) => {
    try {
      const endpoint =
        category && category !== 'all'
          ? `https://dummyjson.com/products/category/${category}?limit=${limit}&skip=${skip}`
          : `https://dummyjson.com/products?limit=${limit}&skip=${skip}`

      const response = await fetch(endpoint)
      if (!response.ok) {
        return rejectWithValue('Unable to load products')
      }
      return await response.json()
    } catch (error) {
      return rejectWithValue(error?.message || 'Unable to load products')
    }
  },
)

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setCategory(state, action) {
      state.category = action.payload
      state.skip = 0
    },
    setPage(state, action) {
      state.skip = action.payload
    },
    setLimit(state, action) {
      state.limit = action.payload
      state.skip = 0
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.pending, (state) => {
        state.categoriesStatus = 'loading'
        state.categoriesError = null
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.categoriesStatus = 'succeeded'
        state.categories = ['all', ...(action.payload || [])]
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.categoriesStatus = 'failed'
        state.categoriesError = action.payload || 'Unable to load categories'
      })
      .addCase(fetchProducts.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.items = action.payload.products || []
        state.total = action.payload.total || 0
        state.skip = action.payload.skip || 0
        state.limit = action.payload.limit || state.limit
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload || 'Unable to load products'
      })
  },
})

export const { setCategory, setPage, setLimit } = productsSlice.actions
export default productsSlice.reducer
