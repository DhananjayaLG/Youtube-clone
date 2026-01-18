import { BrowserRouter, Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import MainLayout from './Layout/MainLayout'
import ShortsPage from './pages/ShortsPage'
import VideoPage from './pages/VideoPage'
import ChannelPage from './pages/ChannelPage'


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout/>}>
          <Route path='/' element={<HomePage/>}/>
          <Route path='/shorts' element={<ShortsPage/>}/>
          <Route path='/video/:videoId' element={<VideoPage/>}/>
          <Route path='/channel/:channelId' element={<ChannelPage/>}/>
        </Route>
        <Route path='/login' element={<LoginPage/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App
