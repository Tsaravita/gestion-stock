// src/components/ProduitList.js
import { useState, useEffect, useMemo } from 'react';
import api from '../services/api';
import { Edit2, Trash2, Eye } from 'lucide-react';

export default function ProduitList({ refreshKey = 0, onEdit, onViewMouvements }) {
  const [produits, setProduits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10; // Tu peux changer ce nombre

  // Filtres par date (pour l'instant sur la date de création si disponible)
  const [dateDebut, setDateDebut] = useState('');
  const [dateFin, setDateFin] = useState('');

  useEffect(() => {
    fetchProduits();
  }, [refreshKey]);

  const fetchProduits = async () => {
    try {
      setLoading(true);
      const res = await api.get('/produits');
      setProduits(res.data);
      setCurrentPage(1); // Retour à la première page après refresh
    } catch (err) {
      console.error(err);
      alert("Erreur de chargement des produits");
    } finally {
      setLoading(false);
    }
  };

  // Filtrage combiné (recherche + date)
  const filteredProduits = useMemo(() => {
    return produits.filter(p => {
      const matchSearch = 
        p.numProduit?.toLowerCase().includes(search.toLowerCase()) ||
        p.designation?.toLowerCase().includes(search.toLowerCase());

      // Filtrage par date (si ton produit a un champ 'created_at')
      let matchDate = true;
      if (dateDebut || dateFin) {
        const produitDate = p.created_at ? new Date(p.created_at) : null;
        if (!produitDate) matchDate = false;
        else {
          if (dateDebut) {
            const debut = new Date(dateDebut);
            matchDate = matchDate && produitDate >= debut;
          }
          if (dateFin) {
            const fin = new Date(dateFin);
            fin.setHours(23, 59, 59);
            matchDate = matchDate && produitDate <= fin;
          }
        }
      }

      return matchSearch && matchDate;
    });
  }, [produits, search, dateDebut, dateFin]);

  // Pagination
  const totalPages = Math.ceil(filteredProduits.length / itemsPerPage);
  const currentProduits = filteredProduits.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleDelete = async (id) => {
    if (!window.confirm("Supprimer ce produit ?")) return;
    try {
      await api.delete(`/produits/${id}`);
      alert("Produit supprimé avec succès");
      fetchProduits();
    } catch (err) {
      alert("Erreur lors de la suppression");
    }
  };

  return (
    <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
      {/* Filtres */}
      <div className="p-6 border-b bg-gray-50 space-y-4">
        <div className="flex flex-col md:flex-row gap-4">
          <input
            type="text"
            placeholder="🔍 Rechercher par N° produit ou désignation..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 px-6 py-4 border border-gray-300 rounded-2xl focus:outline-none focus:border-indigo-500"
          />

          <div className="flex gap-3 items-center">
            <input
              type="date"
              value={dateDebut}
              onChange={(e) => setDateDebut(e.target.value)}
              className="px-4 py-4 border border-gray-300 rounded-2xl"
            />
            <span className="text-gray-400">à</span>
            <input
              type="date"
              value={dateFin}
              onChange={(e) => setDateFin(e.target.value)}
              className="px-4 py-4 border border-gray-300 rounded-2xl"
            />
            <button
              onClick={() => { setDateDebut(''); setDateFin(''); }}
              className="text-sm text-gray-500 hover:text-red-600"
            >
              Effacer
            </button>
          </div>
        </div>
      </div>

      {/* Table */}
      <table className="min-w-full">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-8 py-5 text-left">N° Produit</th>
            <th className="px-8 py-5 text-left">Désignation</th>
            <th className="px-8 py-5 text-right">Stock Actuel</th>
            <th className="px-8 py-5 text-center">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y">
          {loading ? (
            <tr><td colSpan="4" className="text-center py-12">Chargement...</td></tr>
          ) : currentProduits.length === 0 ? (
            <tr><td colSpan="4" className="text-center py-12 text-gray-500">Aucun produit trouvé</td></tr>
          ) : (
            currentProduits.map((p) => (
              <tr key={p.id} className="hover:bg-gray-50">
                <td className="px-8 py-6 font-medium">{p.numProduit}</td>
                <td className="px-8 py-6">{p.designation}</td>
                <td className="px-8 py-6 text-right font-bold text-3xl text-indigo-600">
                  {p.stock || 0}
                </td>
                <td className="px-8 py-6 text-center space-x-3">
                  {onEdit && <button onClick={() => onEdit(p)} className="text-indigo-600 hover:bg-indigo-100 p-3 rounded-xl"><Edit2 size={20} /></button>}
                  {onViewMouvements && <button onClick={() => onViewMouvements(p)} className="text-blue-600 hover:bg-blue-100 p-3 rounded-xl"><Eye size={20} /></button>}
                  <button onClick={() => handleDelete(p.id)} className="text-red-600 hover:bg-red-100 p-3 rounded-xl"><Trash2 size={20} /></button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="px-8 py-5 border-t bg-gray-50 flex items-center justify-between">
          <p className="text-sm text-gray-600">
            Affichage de {(currentPage - 1) * itemsPerPage + 1} à {Math.min(currentPage * itemsPerPage, filteredProduits.length)} sur {filteredProduits.length} produits
          </p>
          
          <div className="flex gap-2">
            <button
              onClick={() => setCurrentPage(p => Math.max(p - 1, 1))}
              disabled={currentPage === 1}
              className="px-6 py-2 border rounded-xl disabled:opacity-50 hover:bg-gray-100"
            >
              Précédent
            </button>
            <button
              onClick={() => setCurrentPage(p => Math.min(p + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="px-6 py-2 border rounded-xl disabled:opacity-50 hover:bg-gray-100"
            >
              Suivant
            </button>
          </div>
        </div>
      )}
    </div>
  );
}