import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import Certificates from './Components/Certificates.jsx'
import ContactMe from './Components/ContactMe.jsx'
import Footer from './Components/footer.jsx'
import Header from './Components/Header.jsx'
import PersonalInfo from './Components/PersonalInfo.jsx'
import ProjectList from './Components/ProjectList.jsx'
import Skills from './Components/Skills.jsx'
import { certificates, personalInfo, projectsList, skills } from './data.js'
import Navbar from './Components/Navbar.jsx'
import ProjectDetails from './Components/ProjectDetails.jsx'


function App() {

  return (
    <BrowserRouter>
    <Navbar />
    <Routes>
      <Route path="/" element={<Header data={{name:personalInfo.name, about:personalInfo.about}}/>}></Route>
      <Route path='/projects' element={<ProjectList projectsList={projectsList} />}></Route>
      <Route path='/projects/:ID' element={<ProjectDetails />}></Route>
      <Route path='/certificates' element={<Certificates data={certificates}/>}> </Route>
      <Route path='/skills' element={<Skills skills={skills}/>}></Route>
      <Route path='/per-info' element={<PersonalInfo data={personalInfo}/>}></Route>
      <Route path='/contact-me' element={<ContactMe profile={personalInfo}/>}></Route>
    </Routes>
    <Footer />
    </BrowserRouter>
   )
}

export default App