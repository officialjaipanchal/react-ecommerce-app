import {
  Card,
  CardContent,
  CardActions,
  CardMedia,
  Typography,
  Button,
  Chip,
  Box,
  Stack,
  Rating,
} from '@mui/material'

function ProductCard({ product, onAdd }) {
  return (
    <Card
      sx={{
        height: '100%',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        borderRadius: 3,
        boxShadow: '0 10px 24px rgba(15, 23, 42, 0.08)',
        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: '0 16px 32px rgba(15, 23, 42, 0.12)',
        },
      }}
    >
      <Box sx={{ position: 'relative' }}>
        <CardMedia
          component="img"
          height="200"
          image={product.thumbnail}
          alt={product.title}
          sx={{ objectFit: 'cover' }}
        />
        <Chip
          label={product.category}
          size="small"
          sx={{ position: 'absolute', top: 12, left: 12, bgcolor: 'white' }}
        />
      </Box>
      <CardContent
        sx={{
          flexGrow: 1,
          display: 'flex',
          flexDirection: 'column',
          gap: 1,
          minHeight: 150,
        }}
      >
        <Stack spacing={1}>
          <Typography
            variant="subtitle1"
            fontWeight={700}
            sx={{
              display: '-webkit-box',
              overflow: 'hidden',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              minHeight: 44,
            }}
          >
            {product.title}
          </Typography>
          <Rating
            value={Number(product.rating || 0)}
            precision={0.5}
            readOnly
            size="small"
          />
        </Stack>
        <Typography
          variant="body2"
          color="text.secondary"
          gutterBottom
          sx={{
            display: '-webkit-box',
            overflow: 'hidden',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            minHeight: 40,
          }}
        >
          {product.description}
        </Typography>
        <Stack direction="row" spacing={1} alignItems="center">
          <Typography variant="h6">${product.price}</Typography>
          {product.discountPercentage ? (
            <Chip
              label={`${Math.round(product.discountPercentage)}% off`}
              size="small"
              color="success"
              variant="outlined"
            />
          ) : null}
        </Stack>
      </CardContent>
      <CardActions sx={{ px: 2, pb: 2 }}>
        <Button variant="contained" fullWidth onClick={() => onAdd(product)}>
          Add to cart
        </Button>
      </CardActions>
    </Card>
  )
}

export default ProductCard
