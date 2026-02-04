import { AppBar, Toolbar, Typography, Button, Badge, Box } from '@mui/material'
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart'
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { logout } from '../features/auth/authSlice'
import { selectCartCount } from '../features/cart/cartSlice'

function Navbar() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const token = useSelector((state) => state.auth.token)
  const user = useSelector((state) => state.auth.user)
  const cartCount = useSelector(selectCartCount)

  const handleLogout = () => {
    dispatch(logout())
    navigate('/login')
  }

  return (
    <AppBar position="sticky" color="default" elevation={1}>
      <Toolbar sx={{ justifyContent: 'space-between' }}>
        <Typography
          variant="h6"
          onClick={() => navigate('/')}
          sx={{ cursor: 'pointer' }}
        >
          ShopSwift
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          {token ? (
            <>
              <Typography variant="body2">
                Welcome{user?.firstName ? `, ${user.firstName}` : ''}
              </Typography>
              <Button
                color="inherit"
                startIcon={
                  <Badge color="primary" badgeContent={cartCount} showZero>
                    <ShoppingCartIcon />
                  </Badge>
                }
                onClick={() => navigate('/checkout')}
              >
                Cart
              </Button>
              <Button variant="outlined" color="primary" onClick={handleLogout}>
                Logout
              </Button>
            </>
          ) : (
            <Button variant="contained" onClick={() => navigate('/login')}>
              Login
            </Button>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  )
}

export default Navbar
