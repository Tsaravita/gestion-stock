// src/components/BonEntreeForm.js
import { useState, useEffect } from 'react';
import api from '../services/api';
import jsPDF from 'jspdf';

export default function BonEntreeForm({ onSuccess }) {
  const [form, setForm] = useState({
    numBonEntree: '',
    produit_id: '',
    qteEntree: '',
    dateEntree: new Date().toISOString().split('T')[0]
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
      const response = await api.post('/bon-entrees', {
        ...form,
        qteEntree: parseInt(form.qteEntree),
        produit_id: parseInt(form.produit_id)
      });
      
      const bonCree = response.data;
      setLastBon(bonCree);

      alert('✅ Bon d\'entrée enregistré avec succès !');
      
      setForm({
        numBonEntree: '',
        produit_id: '',
        qteEntree: '',
        dateEntree: new Date().toISOString().split('T')[0]
      });
      
      if (onSuccess) onSuccess();
    } catch (err) {
      alert(err.response?.data?.message || 'Erreur lors de l\'enregistrement');
    } finally {
      setLoading(false);
    }
  };

  // Impression Simplifiée sans autoTable
  const handlePrintBon = () => {
    if (!lastBon) {
      alert("Veuillez d'abord enregistrer un bon.");
      return;
    }

    try {
      const doc = new jsPDF();
      const produit = produits.find(p => p.id === parseInt(lastBon.produit_id));

      // En-tête
      doc.setFontSize(22);
      doc.text("BON D'ENTRÉE", 105, 25, { align: "center" });

      doc.setFontSize(12);
      doc.text(`N° : ${lastBon.numBonEntree || 'N/A'}`, 20, 45);
      doc.text(`Date : ${lastBon.dateEntree || form.dateEntree}`, 20, 55);
      doc.text("Projet14 - Gestion de Stock", 140, 45);

      // Ligne de séparation
      doc.line(20, 65, 190, 65);

      // Informations
      doc.text("Produit :", 20, 80);
      doc.text(produit?.designation || 'Produit inconnu', 70, 80);

      doc.text("N° Produit :", 20, 95);
      doc.text(produit?.numProduit || '-', 70, 95);

      doc.text("Quantité :", 20, 110);
      doc.text(lastBon.qteEntree.toString(), 70, 110);

      doc.text("Date d'entrée :", 20, 125);
      doc.text(lastBon.dateEntree || form.dateEntree, 70, 125);

      // Signature
      doc.text("Signature Responsable :", 20, 160);
      doc.text("____________________________", 20, 175);

      doc.text("Signature Magasinier :", 120, 160);
      doc.text("____________________________", 120, 175);

      doc.save(`Bon_Entree_${lastBon.numBonEntree || Date.now()}.pdf`);
      
      alert("✅ Bon généré avec succès !");
    } catch (err) {
      console.error(err);
      alert("Erreur lors de la génération du PDF");
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-3xl shadow-xl">
        <h3 className="text-3xl font-bold mb-8 text-green-700">📥 Nouveau Bon d'Entrée</h3>
        
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2">N° Bon d'Entrée</label>
            <input 
              type="text" 
              required 
              value={form.numBonEntree}
              onChange={(e) => setForm({...form, numBonEntree: e.target.value})}
              className="w-full px-5 py-4 border border-gray-300 rounded-2xl focus:outline-none focus:border-green-600"
              placeholder="BE001"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Produit</label>
            <select 
              required
              value={form.produit_id}
              onChange={(e) => setForm({...form, produit_id: e.target.value})}
              className="w-full px-5 py-4 border border-gray-300 rounded-2xl focus:outline-none focus:border-green-600"
            >
              <option value="">Sélectionner un produit</option>
              {produits.map(p => (
                <option key={p.id} value={p.id}>
                  {p.numProduit} - {p.designation}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Quantité Entrée</label>
            <input 
              type="number" 
              required 
              min="1"
              value={form.qteEntree}
              onChange={(e) => setForm({...form, qteEntree: e.target.value})}
              className="w-full px-5 py-4 border border-gray-300 rounded-2xl focus:outline-none focus:border-green-600"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Date d'Entrée</label>
            <input 
              type="date" 
              required 
              value={form.dateEntree}
              onChange={(e) => setForm({...form, dateEntree: e.target.value})}
              className="w-full px-5 py-4 border border-gray-300 rounded-2xl focus:outline-none focus:border-green-600"
            />
          </div>
        </div>

        <div className="flex gap-4 mt-10">
          <button 
            type="submit" 
            disabled={loading}
            className="flex-1 bg-green-600 hover:bg-green-700 text-white py-4 rounded-2xl font-semibold text-lg transition"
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