import { createBrowserRouter } from 'react-router-dom'
import AuthLayout from '../Layout/AuthLayout/AuthLayout'
import UserHome from '../features/User/UserHome/UserHome'
import Login from '../features/Auth/Login'
import Register from '../features/Auth/Register'
import ResetPass from '../features/Auth/ResetPass'
import ChangePass from '../features/Auth/ChangePass'
import ForgetPass from '../features/Auth/ForgetPass'
import UserMasterLayout from '../Layout/UserMasteLayout/UserMasterLayout'
import MasterLayout from '../Layout/MasterLayout/MasterLayout'
import Home from '../features/Admin/Home/Home'
import Users from '../features/Admin/Users/users'
import Booking from '../features/Admin/Booking/Booking'
import Facilities from '../features/Admin/Facilities/Facilities'
import Rooms from '../features/Admin/Rooms/Rooms'
import AddNewRoom from '../features/Admin/Rooms/AddNewRoom/AddNewRoom'
import Ads from '../features/Admin/Ads/Ads'
import AddNewAd from '../features/Admin/Ads/AddNewAd/AddNewAd'
import BookingDetails from '../features/User/Ui/BookingDetails/BookingDetails'
import ExplorePage from '../Pages/ExplorePage/ExplorePage'
import FavoritePage from '../Pages/FavoritesPage/FavoritePage'
import Profile from '../features/User/Ui/Profile/Profile'
import NotFound from '../Common/Components/NotFound'


export const router = createBrowserRouter([
  {path:"/",
    element: <UserMasterLayout/>,
    children:[{index:true, element:<UserHome/>},]
  },
  {
    path: "/auth",
    element: <AuthLayout/>,
    children:[
      {path: 'login', element:<Login/>},
      {path: 'reset-password', element:<ResetPass/>},
      {path: 'change-password', element:<ChangePass/>},
      {path: 'forget-password', element:<ForgetPass/>},
      {path: 'register', element:<Register/>},
    ]
  },
  {
    path: "/admin",
    element: <MasterLayout/>,
    children:[
      {path: 'home', element:<Home/>},
      {path: 'users', element:<Users/>},
      {path: 'booking', element:<Booking/>},
      {path: 'facilities', element:<Facilities/>},
      {path: 'room', element:<Rooms/>},
      {path: 'room/add-room', element:<AddNewRoom/>},
      {path: 'ads', element:<Ads/>},
      {path: 'ads/add-ad', element:<AddNewAd/>},
    ]
  },
  {
    path: "/user",
    element: <UserMasterLayout/>,
    children:[
      {path: 'home', element:<UserHome/>},
      {path: 'explore', element:<ExplorePage/>},
      {path: 'booking-details/:bookingId', element:<BookingDetails/>},
      {path: 'fav', element:<FavoritePage/>},
      {path: 'profile', element:<Profile/>},
     
    ]
  },
  {path:'*', element:<NotFound/>}
])