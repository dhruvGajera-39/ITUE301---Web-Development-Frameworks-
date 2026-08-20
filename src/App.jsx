import './App.css'
import About from './components/About'
import Footer from './components/Footer'
import Header from './components/Header'
import NavBar from './components/NavBar'
import Projects from './components/Projects'
import Skills from './components/Skills'

function App() {
  const studentName = 'Dhruv Gajera'
  const skills = ['HTML', 'CSS', 'JavaScript', 'React', 'Git & GitHub']

  return (
    <div className="portfolio-page">
      <NavBar siteName="Student Portfolio" />
      <main>
        <Header name={studentName} themeColor="#2563eb" />
        <About name={studentName} />
        <Skills skillList={skills} />
        <Projects />
      </main>
      <Footer email="dhruv@example.com" />
    </div>
  )
}

export default App
