import { BrowserRouter, Routes, Route } from 'react-router'
import Layout from './components/layout/Layout'
import Home from './pages/Home'
import Timeline from './pages/Timeline'
import ArtistProfile from './pages/ArtistProfile'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="timeline" element={<Timeline />} />
          <Route path="timeline/:era" element={<Timeline />} />
          <Route path="artist/:slug" element={<ArtistProfile />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
