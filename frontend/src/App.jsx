import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import ProtectedRoute from './components/ProtectedRoute';
import MainLayout from './components/Layout/MainLayout';

import CreateReservation from './pages/CreateReservation';
import MyReservations from './pages/MyReservations';
import AdminReservations from './pages/AdminReservations';
import Menu from './pages/Menu';
import AdminMenu from './pages/AdminMenu';
import Inventory from './pages/Inventory';
import InventoryReport from './pages/InventoryReport';
import MyInvoices from './pages/MyInvoices';
import AdminDashboard from './pages/AdminDashboard';
import CustomerDashboard from './pages/CustomerDashboard';
import Analytics from './pages/Analytics';
import TableManagement from './pages/TableManagement';
import LocationView from './pages/LocationView';
import RatingsView from './pages/RatingsView';

// Layout Wrapper for Protected Routes
const ProtectedLayout = () => (
  <MainLayout>
    <Outlet />
  </MainLayout>
);

const HomeRedirect = () => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" />;
  return user.isAdmin ? <Navigate to="/admin-dashboard" /> : <Navigate to="/dashboard" />;
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomeRedirect />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password/:token" element={<ResetPassword />} />
        
        {/* Protected Routes with MainLayout */}
        <Route element={<ProtectedRoute />}>
          <Route element={<ProtectedLayout />}>
             <Route path="/dashboard" element={<CustomerDashboard />} />
             <Route path="/menu" element={<Menu />} />
             <Route path="/book" element={<CreateReservation />} />
             <Route path="/my-reservations" element={<MyReservations />} />
             <Route path="/my-invoices" element={<MyInvoices />} />
             <Route path="/tables" element={<TableManagement />} />
             <Route path="/location" element={<LocationView />} />
             <Route path="/ratings" element={<RatingsView />} />
          </Route>
        </Route>

        {/* Admin Only Routes with MainLayout */}
        <Route element={<ProtectedRoute adminOnly={true} />}>
          <Route element={<ProtectedLayout />}>
            <Route path="/admin-dashboard" element={<AdminDashboard />} />
            <Route path="/admin-analytics" element={<Analytics />} />
            <Route path="/admin-reservations" element={<AdminReservations />} />
            <Route path="/admin-menu" element={<AdminMenu />} />
            <Route path="/inventory" element={<Inventory />} />
            <Route path="/inventory-report" element={<InventoryReport />} />
            <Route path="/tables" element={<TableManagement />} />
            <Route path="/location" element={<LocationView />} />
            <Route path="/ratings" element={<RatingsView />} />
          </Route>
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
