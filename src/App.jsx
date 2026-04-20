import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import { useState } from "react"

import Navbar from "./components/NavBar"

import Dashboard from "./pages/Dashboard"
import Applications from "./pages/Applications"
import AddApplication from "./pages/AddApplication"
import EditApplication from "./pages/EditApplication"
import Analytics from "./pages/Analytics"

function App() {

  const [applications, setApplications] = useState([])

  const addApplication = (newApplication) => {
    setApplications(prev => [...prev, { id: Date.now(), ...newApplication }])
  }

  return (
    <Router>

      <Navbar />

      <div className="main-content">

        <Routes>

          <Route path="/" element={<Dashboard applications={applications} />} />

          <Route
            path="/applications"
            element={<Applications applications={applications} />}
          />

          <Route
            path="/add"
            element={<AddApplication addApplication={addApplication} />}
          />

          <Route
  path="/edit/:id"
  element={
    <EditApplication
      applications={applications}
      setApplications={setApplications}
    />
  }
/>

          <Route
  path="/analytics"
  element={<Analytics applications={applications} />}
/>

        </Routes>

      </div>

    </Router>
  )
}

export default App