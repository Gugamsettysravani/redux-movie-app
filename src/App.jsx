import React from 'react'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'

import Home from './pages/Home'
import { Provider } from 'react-redux'
import Store from './utils/Store'
import Navbar from './components/Navbar'
import Favorites from './components/Favorites'

const App = () => {
  return (
    <Provider store={Store}>
    <Router>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path='/favorites' element={<Favorites/>} />
      </Routes>
    </Router>
    </Provider>
  )
}

export default App