// src/components/MouvementsModal.js
import { useState, useEffect } from 'react';
import api from '../services/api';

export default function MouvementsModal({ produit, isOpen, onClose }) {
  const [mouvements, setMouvements] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen && produit) fetchMouvements();
  }, [isOpen, produit]);

  const fetchMouvements = async () => {
    setLoading(true);
    try {
      const res = await api.get(`/produits/${produit.id}/mouvements`);
      setMouvements(res.data);
    } catch (err) {
      alert("Erreur lors du chargement de l'historique");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen || !produit) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">
      <div className="bg-white rounded-3xl p-8 w-full max-w-4xl max-h-[90vh] overflow-auto">
        <h2 className="text-2xl font-bold mb-1">Historique des Mouvements</h2>
        <p className="text-gray-600 mb-6">{produit.designation} | Stock actuel : <strong>{produit.stock}</strong></p>

        {loading ? <p>Chargement...</p> : mouvements && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Entrées */}
            <div>
              <h3 className="font-semibold text-green-700 mb-4 flex items-center gap-2">📥 Bons d'Entrée</h3>
              <table className="w-full text-sm">
                <thead className="bg-green-50">
                  <tr><th className="text-left p-3">N° Bon</th><th className="text-right p-3">Qté</th><th className="text-right p-3">Date</th></tr>
                </thead>
                <tbody>
                  {mouvements.entrees.map(e => (
                    <tr key={e.id} className="border-t">
                      <td className="p-3">{e.numBonEntree}</td>
                      <td className="p-3 text-right text-green-600 font-medium">+{e.qteEntree}</td>
                      <td className="p-3 text-right">{e.dateEntree}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Sorties */}
            <div>
              <h3 className="font-semibold text-red-700 mb-4 flex items-center gap-2">📤 Bons de Sortie</h3>
              <table className="w-full text-sm">
                <thead className="bg-red-50">
                  <tr><th className="text-left p-3">N° Bon</th><th className="text-right p-3">Qté</th><th className="text-right p-3">Date</th></tr>
                </thead>
                <tbody>
                  {mouvements.sorties.map(s => (
                    <tr key={s.id} className="border-t">
                      <td className="p-3">{s.numBonSortie}</td>
                      <td className="p-3 text-right text-red-600 font-medium">-{s.qteSortie}</td>
                      <td className="p-3 text-right">{s.dateSortie}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        <button 
          onClick={onClose}
          className="mt-8 w-full py-4 bg-gray-900 text-white rounded-2xl font-medium hover:bg-gray-800"
        >
          Fermer
        </button>
      </div>
    </div>
  );
}