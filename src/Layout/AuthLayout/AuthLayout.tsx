import Box from '@mui/material/Box';
import { Outlet } from 'react-router-dom';


export default function AuthLayout() {
  return (
    <div>
      AuthLayout
      <Box>
        fotm and img
      </Box>
      <Outlet/>
    </div>
  )
}
