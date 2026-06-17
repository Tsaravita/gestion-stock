// src/components/ProduitModal.js
import { useState, useEffect } from 'react';
import api from '../services/api';

export default function ProduitModal({ produit, isOpen, onClose, onSuccess }) {
  const [form, setForm] = useState({ numProduit: '', designation: '', stock: 0 });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (produit) {
      setForm({
        numProduit: produit.numProduit,
        designation: produit.designation,
        stock: produit.stock
      });
    }
  }, [produit]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.put(`/produits/${produit.id}`, form);
      alert("✅ Produit modifié avec succès !");
      onSuccess();
      onClose();
    } catch (err) {
      alert(err.response?.data?.errors ? JSON.stringify(err.response.data.errors) : "Erreur lors de la modification");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">
      <div className="bg-white rounded-3xl p-8 w-full max-w-md shadow-2xl">
        <h2 className="text-2xl font-bold mb-6 text-gray-900">Modifier le Produit</h2>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2">N° Produit</label>
            <input 
              type="text" 
              value={form.numProduit} 
              onChange={(e) => setForm({...form, numProduit: e.target.value})}
              className="w-full px-5 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Désignation</label>
            <input 
              type="text" 
              value={form.designation} 
              onChange={(e) => setForm({...form, designation: e.target.value})}
              className="w-full px-5 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Stock Actuel</label>
            <input 
              type="number" 
              value={form.stock} 
              onChange={(e) => setForm({...form, stock: parseInt(e.target.value) || 0})}
              className="w-full px-5 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div className="flex gap-4 pt-4">
            <button 
              type="button" 
              onClick={onClose}
              className="flex-1 py-4 border border-gray-300 rounded-2xl font-medium hover:bg-gray-100"
            >
              Annuler
            </button>
            <button 
              type="submit" 
              disabled={loading}
              className="flex-1 py-4 bg-indigo-600 text-white rounded-2xl font-medium hover:bg-indigo-700 disabled:opacity-70"
            >
              {loading ? 'Enregistrement...' : 'Enregistrer les modifications'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}