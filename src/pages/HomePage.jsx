import { useEffect } from 'react'
import {
  Container,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Pagination,
  Stack,
  CircularProgress,
  Alert,
  Box,
} from '@mui/material'
import { useDispatch, useSelector } from 'react-redux'
import {
  fetchCategories,
  fetchProducts,
  setCategory,
  setPage,
} from '../features/products/productsSlice'
import { addToCart } from '../features/cart/cartSlice'
import ProductCard from '../components/ProductCard'

function HomePage() {
  const dispatch = useDispatch()
  const {
    items,
    total,
    limit,
    skip,
    category,
    status,
    error,
    categories,
    categoriesStatus,
  } = useSelector((state) => state.products)

  useEffect(() => {
    if (categoriesStatus === 'idle') {
      dispatch(fetchCategories())
    }
  }, [categoriesStatus, dispatch])

  useEffect(() => {
    dispatch(fetchProducts({ category, limit, skip }))
  }, [category, limit, skip, dispatch])

  const handleCategoryChange = (event) => {
    dispatch(setCategory(event.target.value))
  }

  const pageCount = Math.max(1, Math.ceil(total / limit))
  const currentPage = Math.floor(skip / limit) + 1

  const categoryOptions = (categories.length ? categories : ['all']).map(
    (entry) => (typeof entry === 'string' ? entry : entry?.slug || entry?.name),
  )

  return (
    <Container maxWidth="xl">
      <Stack spacing={4}>
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          justifyContent="space-between"
          alignItems={{ xs: 'flex-start', md: 'center' }}
          spacing={2}
        >
          <div>
            <Typography variant="h4" fontWeight={700} gutterBottom>
              Discover products
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Browse curated items and add favorites to your cart.
            </Typography>
          </div>
          <FormControl sx={{ minWidth: 220 }}>
            <InputLabel id="category-label">Category</InputLabel>
            <Select
              labelId="category-label"
              label="Category"
              value={category}
              onChange={handleCategoryChange}
            >
              {categoryOptions.map((entry) => (
                <MenuItem key={entry} value={entry}>
                  {entry}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Stack>

        {status === 'loading' && (
          <Stack alignItems="center" sx={{ py: 6 }}>
            <CircularProgress />
          </Stack>
        )}
        {error && <Alert severity="error">{error}</Alert>}

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',
              sm: 'repeat(2, 1fr)',
              md: 'repeat(3, 1fr)',
              lg: 'repeat(4, 1fr)',
            },
            gap: { xs: 2, md: 3 },
          }}
        >
          {items.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAdd={(item) => dispatch(addToCart(item))}
            />
          ))}
        </Box>

        {items.length === 0 && status === 'succeeded' && (
          <Typography color="text.secondary">
            No products found for this category.
          </Typography>
        )}

        <Stack alignItems="center">
          <Pagination
            count={pageCount}
            page={currentPage}
            color="primary"
            onChange={(_, page) => dispatch(setPage((page - 1) * limit))}
          />
        </Stack>
      </Stack>
    </Container>
  )
}

export default HomePage
