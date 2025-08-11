import './App.css'
import ProfileCard from './components/ProfileCard/profileCard'

function App() {
  return (
    <>
      <ProfileCard name="John" title="Software Engineer" imageUrl="images/John.webp" />
      <ProfileCard name="Jason" title="Project Manager" imageUrl="images/Jason.webp" />
      <ProfileCard name="Gordon" title="Dev-ops" imageUrl="images/Gordon.webp" />
    </>
  )
}

export default App
