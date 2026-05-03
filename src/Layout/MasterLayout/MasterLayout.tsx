import Box from '@mui/material/Box';
import { Outlet } from 'react-router-dom';


export default function MasterLayout() {
  return (
    <div>
      MasterLayout
      <Box>
        fotm and img
      </Box>
      <Outlet/>
    </div>
  )
}
