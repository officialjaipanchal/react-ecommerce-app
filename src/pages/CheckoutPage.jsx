import { useState } from 'react'
import {
  Container,
  Paper,
  Stack,
  Typography,
  IconButton,
  TextField,
  Divider,
  Button,
  Snackbar,
  Alert,
} from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete'
import { useDispatch, useSelector } from 'react-redux'
import {
  clearCart,
  removeFromCart,
  selectCartTotal,
  updateQuantity,
} from '../features/cart/cartSlice'

function CheckoutPage() {
  const dispatch = useDispatch()
  const items = useSelector((state) => state.cart.items)
  const total = useSelector(selectCartTotal)
  const [showSuccess, setShowSuccess] = useState(false)
  const [orderPlaced, setOrderPlaced] = useState(false)

  if (items.length === 0 && !orderPlaced) {
    return (
      <Container maxWidth="md">
        <Paper sx={{ p: 4 }}>
          <Stack spacing={2} alignItems="center">
            <Typography variant="h5">Your cart is empty</Typography>
            <Typography color="text.secondary">
              Browse products and add items to start checkout.
            </Typography>
            <Button variant="contained" href="/">
              Continue shopping
            </Button>
          </Stack>
        </Paper>
      </Container>
    )
  }

  if (orderPlaced) {
    return (
      <Container maxWidth="md">
        <Paper sx={{ p: 4 }}>
          <Stack spacing={2} alignItems="center">
            <Typography variant="h5">Order confirmed</Typography>
            <Typography color="text.secondary">
              Thanks for your purchase! A confirmation email is on the way.
            </Typography>
            <Button variant="contained" href="/">
              Continue shopping
            </Button>
          </Stack>
        </Paper>
      </Container>
    )
  }

  return (
    <Container maxWidth="md">
      <Stack spacing={3}>
        <Typography variant="h4" fontWeight={700}>
          Checkout
        </Typography>
        <Paper sx={{ p: 3 }}>
          <Stack spacing={3}>
            {items.map((item) => (
              <Stack key={item.id} spacing={2}>
                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    width={120}
                    height={90}
                    style={{ borderRadius: 8, objectFit: 'cover' }}
                  />
                  <Stack flex={1} spacing={1}>
                    <Typography variant="h6">{item.title}</Typography>
                    <Typography color="text.secondary">
                      ${item.price} each
                    </Typography>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <TextField
                        label="Qty"
                        type="number"
                        size="small"
                        value={item.quantity}
                        inputProps={{ min: 1 }}
                        onChange={(event) =>
                          dispatch(
                            updateQuantity({
                              id: item.id,
                              quantity: Math.max(
                                1,
                                Number(event.target.value) || 1,
                              ),
                            }),
                          )
                        }
                        sx={{ width: 120 }}
                      />
                      <Typography fontWeight={600}>
                        ${(item.price * item.quantity).toFixed(2)}
                      </Typography>
                    </Stack>
                  </Stack>
                  <IconButton
                    color="error"
                    onClick={() => dispatch(removeFromCart(item.id))}
                  >
                    <DeleteIcon />
                  </IconButton>
                </Stack>
                <Divider />
              </Stack>
            ))}
            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              justifyContent="space-between"
              alignItems={{ xs: 'flex-start', sm: 'center' }}
              spacing={2}
            >
              <Typography variant="h6">
                Total: ${total.toFixed(2)}
              </Typography>
              <Stack direction="row" spacing={2}>
                <Button variant="outlined" onClick={() => dispatch(clearCart())}>
                  Clear cart
                </Button>
                <Button
                  variant="contained"
                  onClick={() => {
                    dispatch(clearCart())
                    setShowSuccess(true)
                    setOrderPlaced(true)
                  }}
                >
                  Place order
                </Button>
              </Stack>
            </Stack>
          </Stack>
        </Paper>
      </Stack>
      <Snackbar
        open={showSuccess}
        autoHideDuration={2500}
        onClose={() => setShowSuccess(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity="success" variant="filled">
          Order placed successfully!
        </Alert>
      </Snackbar>
    </Container>
  )
}

export default CheckoutPage
