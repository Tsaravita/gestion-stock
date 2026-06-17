// src/App.js
import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';

import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import ProduitList from './components/ProduitList';
import ProduitForm from './components/ProduitForm';
import BonEntreeForm from './components/BonEntreeForm';
import BonSortieForm from './components/BonSortieForm';
import ProduitModal from './components/ProduitModal';
import MouvementsModal from './components/MouvementsModal';
import Login from './components/Login';

function PrivateRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="min-h-screen flex items-center justify-center text-xl">Chargement...</div>;
  return user ? children : <Navigate to="/login" replace />;
}

function AppContent() {
  const [refreshKey, setRefreshKey] = useState(0);
  const [selectedProduit, setSelectedProduit] = useState(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedProduitMvt, setSelectedProduitMvt] = useState(null);
  const [isMvtModalOpen, setIsMvtModalOpen] = useState(false);

  const handleSuccess = () => setRefreshKey(prev => prev + 1);

  const handleEdit = (produit) => {
    setSelectedProduit(produit);
    setIsEditModalOpen(true);
  };

  const handleViewMouvements = (produit) => {
    setSelectedProduitMvt(produit);
    setIsMvtModalOpen(true);
  };

  const handleCloseEdit = () => {
    setIsEditModalOpen(false);
    setSelectedProduit(null);
  };

  const handleCloseMvt = () => {
    setIsMvtModalOpen(false);
    setSelectedProduitMvt(null);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <main className="max-w-7xl mx-auto px-6 py-10">
        <Routes>
          <Route path="/login" element={<Login />} />

          {/* Dashboard principal */}
          <Route path="/" element={
            <PrivateRoute>
              <Dashboard refreshKey={refreshKey} />
            </PrivateRoute>
          } />

          {/* État du Stock (comme avant) */}
          <Route path="/stock" element={
            <PrivateRoute>
              <div>
                <h2 className="text-3xl font-bold mb-8">📊 État du Stock</h2>
                <ProduitList 
                  refreshKey={refreshKey} 
                  onEdit={handleEdit} 
                  onViewMouvements={handleViewMouvements} 
                />
              </div>
            </PrivateRoute>
          } />

          {/* Gestion des Produits */}
          <Route path="/produits" element={
            <PrivateRoute>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                <div className="lg:col-span-5">
                  <h2 className="text-3xl font-bold mb-8">Nouveau Produit</h2>
                  <ProduitForm onSuccess={handleSuccess} />
                </div>
                <div className="lg:col-span-7">
                  <h2 className="text-3xl font-bold mb-8">Liste des Produits</h2>
                  <ProduitList 
                    refreshKey={refreshKey} 
                    onEdit={handleEdit} 
                    onViewMouvements={handleViewMouvements} 
                  />
                </div>
              </div>
            </PrivateRoute>
          } />

          <Route path="/entrees" element={
            <PrivateRoute>
              <BonEntreeForm onSuccess={handleSuccess} />
            </PrivateRoute>
          } />

          <Route path="/sorties" element={
            <PrivateRoute>
              <BonSortieForm onSuccess={handleSuccess} />
            </PrivateRoute>
          } />
        </Routes>
      </main>

      {/* Modals */}
      <ProduitModal 
        produit={selectedProduit} 
        isOpen={isEditModalOpen} 
        onClose={handleCloseEdit} 
        onSuccess={handleSuccess} 
      />

      <MouvementsModal 
        produit={selectedProduitMvt} 
        isOpen={isMvtModalOpen} 
        onClose={handleCloseMvt} 
      />
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </Router>
  );
}