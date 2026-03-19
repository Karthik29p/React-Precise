import { BrowserRouter, Routes, Route } from 'react-router-dom'
import HomePage from '../pages/Home'
import IntermediaryPage from '../pages/Intermediary'
import ResidentialProducts from '../pages/ResidentialProducts'


function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<HomePage />} />

        <Route path="/intermediary" element={<IntermediaryPage />} />

        <Route path="/intermediary/:tab" element={<IntermediaryPage />} />

        <Route path="/residential-products" element={<ResidentialProducts />} />

       

      </Routes>
    </BrowserRouter>
  )
}

export default AppRouter