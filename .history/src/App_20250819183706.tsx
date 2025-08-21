import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Branches from './pages/Branches';
import Customers from './pages/Customers';
import Products from './pages/Products';
import Invoice from './pages/Invoice';
import Reports from './pages/Reports';
import Settings from './pages/Settings';
import UserManagement from './pages/UserManagement';
import PinLogin from './pages/PinLogin';
import { useState } from 'react'; // Add this import

function App() {
  // Add state to track authentication
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState(null); // You'll need to set this from your auth system

  const handlePinVerified = () => {
    setIsAuthenticated(true);
    // Redirect or perform other actions after successful PIN verification
  };

  return (
    <Router>
      <Routes>
        {/* Redirect root path to dashboard */}
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        
        {/* Dashboard as main landing page */}
        <Route path="/dashboard" element={<Dashboard />} />
        
        {/* Other routes */}
        <Route path="/branches" element={<Branches />} />
        <Route path="/customers" element={<Customers />} />
        <Route path="/products" element={<Products />} />
        <Route path="/invoice" element={<Invoice />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/users" element={<UserManagement />} />
        
        {/* Fixed: Provide required props to PinLogin */}
        <Route 
          path="/login" 
          element={
            <PinLogin 
              onPinVerified={handlePinVerified} 
              user={currentUser} 
            />
          } 
        />
      </Routes>
    </Router>
  );
}

export default App;