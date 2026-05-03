import Box from '@mui/material/Box';
import { Outlet } from 'react-router-dom';


export default function UserMasterLayout() {
  return (
    <div>
      UserMasterLayout
      <Box>
        fotm and img
      </Box>
      <Outlet/>
    </div>
  
  )
}
