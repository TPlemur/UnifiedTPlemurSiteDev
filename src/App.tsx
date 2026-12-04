// Lays out header and footer, and defines the routes for the pages in the app.

import './App.css'
import Header from './modules/Header.tsx'
import Footer from './modules/Footer.tsx'

import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Home from './pages/Home.tsx'
import CueUtil from './pages/cueUtil.tsx'

import Chocolate from './pages/Chocolate/Chocolate.tsx'


import Portfolio from './pages/Portfolio/portfolio.tsx'
import Vines from './pages/Portfolio/vines.tsx'
import QuasarEscape from './pages/Portfolio/QuasarEscape.tsx'
import AxisLost from './pages/Portfolio/AxisLost.tsx'
import OneButton from './pages/Portfolio/OneButton.tsx'
import LaForret from './pages/Portfolio/LaForret.tsx'
import CurseMon from './pages/Portfolio/CurseMon.tsx'
import ToyBox from './pages/Portfolio/ToyBox.tsx'
import Grimwood from './pages/Portfolio/Grimwood.tsx'
import Ferrous from './pages/Portfolio/Ferrous.tsx'
import Elemental from './pages/Portfolio/Elemental.tsx'
import PortalThree from './pages/Portfolio/PortalThree.tsx'
import DnD from './pages/Portfolio/DnD.tsx'
import ServerAdmin from './pages/Portfolio/ServerAdmin.tsx'

import Engineer from './pages/Engineer/Engineer.tsx'
import Puzzles from './pages/Engineer/Puzzles.tsx'
import Robotics from './pages/Engineer/Robotics.tsx'
import Table from './pages/Engineer/Table.tsx'
import Kallax from './pages/Engineer/Kallax.tsx'
import About from './pages/About.tsx'
import NotFound from './pages/NotFound.tsx'
import QuasarEscapeRedirect from './pages/QuasarEscapeRedirect.tsx'

import { ThemeProvider, createTheme } from '@mui/material/styles';

const theme = createTheme({
  cssVariables: {
    nativeColor: true,
  },
  palette: {
    primary: {
      main: 'var(--text)',
    },
    text: {
      primary: 'var(--text)',
      secondary: 'var(--text-h)'
    },
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <BrowserRouter>
      
        <Header />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/ReactWebsiteDist/" element={<Home />} /> {/* Change to actual home page*/}
          <Route path="/Chocolate" element={<Chocolate />} />
          <Route path="/Portfolio" element={<Portfolio />} />
          <Route path="/Engineer" element={<Engineer />} />
          <Route path="/Portfolio/Vines" element={<Vines/>}/>
          <Route path="/Portfolio/QuasarEscape" element={<QuasarEscape/>}/>
          <Route path="/Portfolio/AxisLost" element={<AxisLost/>}/>
          <Route path="/Portfolio/OneButton" element={<OneButton/>}/>
          <Route path="/Portfolio/LaForret" element={<LaForret/>}/>
          <Route path="/Portfolio/CurseMon" element={<CurseMon/>}/>
          <Route path="/Portfolio/ToyBox" element={<ToyBox/>}/>
          <Route path="/Portfolio/Grimwood" element={<Grimwood/>}/>
          <Route path="/Portfolio/Ferrous" element={<Ferrous/>}/>
          <Route path="/Portfolio/Elemental" element={<Elemental/>}/>
          <Route path="/Portfolio/Portal3" element={<PortalThree/>}/>
          <Route path="/Portfolio/DnD" element={<DnD/>}/>
          <Route path="/Engineer/Puzzles" element={<Puzzles/>}/>
          <Route path="/Engineer/Robotics" element={<Robotics/>}/>
          <Route path="/Engineer/Table" element={<Table/>}/>
          <Route path="/Engineer/Kallax" element={<Kallax/>}/>
          <Route path="/Portfolio/ServerAdmin" element={<ServerAdmin/>}/>
          <Route path="/About" element={<About/>}/>
          <Route path="/QuasarEscape" element={<QuasarEscapeRedirect/>}/>
          {/* Catch-all: only reached when no route above matches */}
          <Route path="*" element={<NotFound/>}/>
          <Route path="/cueUtil" element={<CueUtil/>}/>
        </Routes>

        <Footer />

      </BrowserRouter>
    </ThemeProvider>
  )
}

export default App
