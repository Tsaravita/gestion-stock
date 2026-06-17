// src/components/ProduitForm.js
import { useState } from 'react';
import api from '../services/api';

export default function ProduitForm({ onSuccess }) {
  const [form, setForm] = useState({ numProduit: '', designation: '', stock: 0 });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/produits', form);
      alert('Produit ajouté avec succès !');
      setForm({ numProduit: '', designation: '', stock: 0 });
      if (onSuccess) onSuccess();
    } catch (err) {
      alert(err.response?.data?.errors?.numProduit || 'Erreur lors de l’ajout');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-lg max-w-lg">
      <h3 className="text-2xl font-bold mb-6">Nouveau Produit</h3>
      
      <div className="space-y-5">
        <div>
          <label className="block text-sm font-medium mb-1">N° Produit</label>
          <input type="text" required value={form.numProduit} onChange={(e) => setForm({...form, numProduit: e.target.value})} className="w-full px-4 py-3 border rounded-xl" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Désignation</label>
          <input type="text" required value={form.designation} onChange={(e) => setForm({...form, designation: e.target.value})} className="w-full px-4 py-3 border rounded-xl" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Stock Initial</label>
          <input type="number" required min="0" value={form.stock} onChange={(e) => setForm({...form, stock: parseInt(e.target.value)})} className="w-full px-4 py-3 border rounded-xl" />
        </div>
      </div>

      <button type="submit" disabled={loading} className="mt-8 w-full bg-indigo-600 hover:bg-indigo-700 text-white py-4 rounded-xl font-semibold text-lg transition">
        {loading ? 'Ajout en cours...' : 'Ajouter le Produit'}
      </button>
    </form>
  );
}