import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'

// NOTE: About, Services, Projects, Clients, Gallery, Careers, Blog, Contact,
// and Privacy Policy pages are added in the next step — routes below will be
// extended with the same <Route path="..." element={<Page />} /> pattern.

const App = () => {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
      </Route>
    </Routes>
  )
}

export default App
