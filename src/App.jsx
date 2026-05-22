import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/layout/Navbar';

import HomePage       from './pages/HomePage';
import LoginPage      from './pages/LoginPage';
import RegisterPage   from './pages/RegisterPage';
import BrowsePage     from './pages/BrowsePage';
import ItemDetailPage from './pages/ItemDetailPage';
import MyItemsPage    from './pages/MyItemsPage';
import ItemFormPage   from './pages/ItemFormPage';
import SwapsPage      from './pages/SwapsPage';
import ProfilePage    from './pages/ProfilePage';

function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-cream-50">
      <Navbar />
      <main className="flex-1">{children}</main>
      <footer className="border-t border-cream-200 py-6 px-4 text-center">
        <p className="text-forest-300 text-xs">
          © {new Date().getFullYear()} SwapIt — Trade what you have, get what you need.
        </p>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Public */}
          <Route path="/"         element={<Layout><HomePage /></Layout>} />
          <Route path="/login"    element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Protected */}
          <Route path="/browse" element={
            <ProtectedRoute><Layout><BrowsePage /></Layout></ProtectedRoute>
          }/>
          <Route path="/items/:itemId" element={
            <ProtectedRoute><Layout><ItemDetailPage /></Layout></ProtectedRoute>
          }/>
          <Route path="/my-items" element={
            <ProtectedRoute><Layout><MyItemsPage /></Layout></ProtectedRoute>
          }/>
          <Route path="/my-items/new" element={
            <ProtectedRoute><Layout><ItemFormPage /></Layout></ProtectedRoute>
          }/>
          <Route path="/my-items/:itemId/edit" element={
            <ProtectedRoute><Layout><ItemFormPage /></Layout></ProtectedRoute>
          }/>
          <Route path="/swaps" element={
            <ProtectedRoute><Layout><SwapsPage /></Layout></ProtectedRoute>
          }/>
          <Route path="/profile" element={
            <ProtectedRoute><Layout><ProfilePage /></Layout></ProtectedRoute>
          }/>

          {/* 404 */}
          <Route path="*" element={
            <Layout>
              <div className="min-h-[60vh] flex flex-col items-center justify-center text-center p-8">
                <p className="text-6xl mb-4">🗺️</p>
                <h2 className="font-display text-3xl font-bold text-forest-900 mb-2">Page not found</h2>
                <p className="text-forest-400 mb-6">This page doesn't exist or has moved.</p>
                <a href="/" className="text-forest-700 font-semibold hover:underline">← Go home</a>
              </div>
            </Layout>
          }/>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
