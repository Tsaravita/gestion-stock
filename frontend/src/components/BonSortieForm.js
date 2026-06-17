// src/components/BonSortieForm.js
import { useState, useEffect } from 'react';
import api from '../services/api';
import jsPDF from 'jspdf';

export default function BonSortieForm({ onSuccess }) {
  const [form, setForm] = useState({
    numBonSortie: '',
    produit_id: '',
    qteSortie: '',
    dateSortie: new Date().toISOString().split('T')[0]
  });
  const [produits, setProduits] = useState([]);
  const [loading, setLoading] = useState(false);
  const [lastBon, setLastBon] = useState(null);

  useEffect(() => {
    api.get('/produits').then(res => setProduits(res.data));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await api.post('/bon-sorties', {
        ...form,
        qteSortie: parseInt(form.qteSortie),
        produit_id: parseInt(form.produit_id)
      });
      
      const bonCree = response.data;
      setLastBon(bonCree);

      alert('✅ Bon de sortie enregistré avec succès !');
      
      setForm({
        numBonSortie: '',
        produit_id: '',
        qteSortie: '',
        dateSortie: new Date().toISOString().split('T')[0]
      });
      
      if (onSuccess) onSuccess();
    } catch (err) {
      alert(err.response?.data?.message || 'Erreur lors de l\'enregistrement (stock insuffisant ?)');
    } finally {
      setLoading(false);
    }
  };

  // Impression Simplifiée
  const handlePrintBon = () => {
    if (!lastBon) {
      alert("Veuillez d'abord enregistrer un bon de sortie");
      return;
    }

    try {
      const doc = new jsPDF();
      const produit = produits.find(p => p.id === parseInt(lastBon.produit_id));

      // En-tête
      doc.setFontSize(22);
      doc.text("BON DE SORTIE", 105, 25, { align: "center" });

      doc.setFontSize(12);
      doc.text(`N° : ${lastBon.numBonSortie || 'N/A'}`, 20, 45);
      doc.text(`Date : ${lastBon.dateSortie || form.dateSortie}`, 20, 55);
      doc.text("Projet14 - Gestion de Stock", 140, 45);

      // Ligne de séparation
      doc.line(20, 65, 190, 65);

      // Informations
      doc.text("Produit :", 20, 80);
      doc.text(produit?.designation || 'Produit inconnu', 70, 80);

      doc.text("N° Produit :", 20, 95);
      doc.text(produit?.numProduit || '-', 70, 95);

      doc.text("Quantité Sortie :", 20, 110);
      doc.text(lastBon.qteSortie.toString(), 70, 110);

      doc.text("Date de sortie :", 20, 125);
      doc.text(lastBon.dateSortie || form.dateSortie, 70, 125);

      // Signature
      doc.text("Signature Responsable :", 20, 160);
      doc.text("____________________________", 20, 175);

      doc.text("Signature Magasinier :", 120, 160);
      doc.text("____________________________", 120, 175);

      doc.save(`Bon_Sortie_${lastBon.numBonSortie || Date.now()}.pdf`);
      
      alert("✅ Bon de sortie généré avec succès !");
    } catch (err) {
      console.error(err);
      alert("Erreur lors de la génération du PDF");
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-3xl shadow-xl">
        <h3 className="text-3xl font-bold mb-8 text-red-700">📤 Nouveau Bon de Sortie</h3>
        
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2">N° Bon de Sortie</label>
            <input 
              type="text" 
              required 
              value={form.numBonSortie}
              onChange={(e) => setForm({...form, numBonSortie: e.target.value})}
              className="w-full px-5 py-4 border border-gray-300 rounded-2xl focus:outline-none focus:border-red-600"
              placeholder="BS001"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Produit</label>
            <select 
              required
              value={form.produit_id}
              onChange={(e) => setForm({...form, produit_id: e.target.value})}
              className="w-full px-5 py-4 border border-gray-300 rounded-2xl focus:outline-none focus:border-red-600"
            >
              <option value="">Sélectionner un produit</option>
              {produits.map(p => (
                <option key={p.id} value={p.id}>
                  {p.numProduit} - {p.designation} (Stock: {p.stock})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Quantité Sortie</label>
            <input 
              type="number" 
              required 
              min="1"
              value={form.qteSortie}
              onChange={(e) => setForm({...form, qteSortie: e.target.value})}
              className="w-full px-5 py-4 border border-gray-300 rounded-2xl focus:outline-none focus:border-red-600"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Date de Sortie</label>
            <input 
              type="date" 
              required 
              value={form.dateSortie}
              onChange={(e) => setForm({...form, dateSortie: e.target.value})}
              className="w-full px-5 py-4 border border-gray-300 rounded-2xl focus:outline-none focus:border-red-600"
            />
          </div>
        </div>

        <div className="flex gap-4 mt-10">
          <button 
            type="submit" 
            disabled={loading}
            className="flex-1 bg-red-600 hover:bg-red-700 text-white py-4 rounded-2xl font-semibold text-lg transition"
          >
            {loading ? 'Enregistrement...' : 'Enregistrer le Bon'}
          </button>

          <button 
            type="button"
            onClick={handlePrintBon}
            className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white py-4 rounded-2xl font-semibold text-lg transition"
          >
            🖨️ Imprimer le Bon
          </button>
        </div>
      </form>
    </div>
  );
}