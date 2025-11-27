// App.js
import React from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  NavLink,
} from 'react-router-dom';
import Appointments from './pages/Appointments';
import Doctors from './pages/Doctors';
import Patients from './pages/Patients';
import LandingPage from './pages/LandingPage';

const App = () => {
  return (
    <Router>
      <div className="min-h-screen bg-gray-100">
        {/* Header */}
        <header className="bg-white shadow">
          <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
            <h1 className="text-2xl font-bold text-green-600">
              GFG - Hospital Management App
            </h1>
          </div>
        </header>

        {/* Navbar */}
        <nav className="bg-green-600">
          <div className="max-w-5xl mx-auto px-4">
            <ul className="flex space-x-4">
              <li>
                <NavLink
                  to="/appointments"
                  className={({ isActive }) =>
                    [
                      'inline-block px-4 py-2 text-sm font-medium border-b-2 transition-colors',
                      isActive
                        ? 'text-white border-white'
                        : 'text-green-100 border-transparent hover:border-green-200 hover:text-white',
                    ].join(' ')
                  }
                >
                  Appointments
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/doctors"
                  className={({ isActive }) =>
                    [
                      'inline-block px-4 py-2 text-sm font-medium border-b-2 transition-colors',
                      isActive
                        ? 'text-white border-white'
                        : 'text-green-100 border-transparent hover:border-green-200 hover:text-white',
                    ].join(' ')
                  }
                >
                  Doctors
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/patients"
                  className={({ isActive }) =>
                    [
                      'inline-block px-4 py-2 text-sm font-medium border-b-2 transition-colors',
                      isActive
                        ? 'text-white border-white'
                        : 'text-green-100 border-transparent hover:border-green-200 hover:text-white',
                    ].join(' ')
                  }
                >
                  Patients
                </NavLink>
              </li>
            </ul>
          </div>
        </nav>

        {/* Main content */}
        <main className="max-w-5xl mx-auto px-4 py-6">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/appointments" element={<Appointments />} />
            <Route path="/doctors" element={<Doctors />} />
            <Route path="/patients" element={<Patients />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
};

export default App;
