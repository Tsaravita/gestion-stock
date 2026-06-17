// src/components/Dashboard.js
import { useState, useEffect } from 'react';
import api from '../services/api';
import { Package, ArrowDownCircle, ArrowUpCircle, TrendingUp, AlertTriangle, DollarSign, RefreshCw } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

export default function Dashboard({ refreshKey }) {
  const [stats, setStats] = useState({
    totalProduits: 0,
    stockTotal: 0,
    valeurStock: 0,
    entreesMois: 0,
    sortiesMois: 0,
    entreesTotal: 0,
    sortiesTotal: 0,
  });
  const [lowStock, setLowStock] = useState([]);
  const [chartData, setChartData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [period, setPeriod] = useState('thisMonth'); // thisMonth, lastMonth, thisYear, all

  useEffect(() => {
    fetchDashboardData();
  }, [refreshKey, period]);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [produitsRes, entreesRes, sortiesRes] = await Promise.all([
        api.get('/produits'),
        api.get('/bon-entrees'),
        api.get('/bon-sorties')
      ]);

      const produits = produitsRes.data;
      let entrees = entreesRes.data;
      let sorties = sortiesRes.data;

      // Filtrage selon la période
      if (period !== 'all') {
        const now = new Date();
        let startDate;

        if (period === 'thisMonth') {
          startDate = new Date(now.getFullYear(), now.getMonth(), 1);
        } else if (period === 'lastMonth') {
          startDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);
        } else if (period === 'thisYear') {
          startDate = new Date(now.getFullYear(), 0, 1);
        }

        entrees = entrees.filter(b => new Date(b.dateEntree || b.created_at) >= startDate);
        sorties = sorties.filter(b => new Date(b.dateSortie || b.created_at) >= startDate);
      }

      const totalStock = produits.reduce((sum, p) => sum + Number(p.stock || 0), 0);
      const valeurStock = produits.reduce((sum, p) => 
        sum + (Number(p.stock || 0) * Number(p.prixAchat || p.prix || 0)), 0
      );

      const lowStockProducts = produits
        .filter(p => Number(p.stock) > 0 && Number(p.stock) < 10)
        .sort((a, b) => a.stock - b.stock)
        .slice(0, 5);

      const topProducts = [...produits]
        .sort((a, b) => b.stock - a.stock)
        .slice(0, 7)
        .map(p => ({
          name: p.numProduit?.length > 9 ? p.numProduit.substring(0,9) + '..' : p.numProduit,
          stock: Number(p.stock),
        }));

      setStats({
        totalProduits: produits.length,
        stockTotal: totalStock,
        valeurStock: Math.round(valeurStock),
        entreesMois: entrees.length,
        sortiesMois: sorties.length,
        entreesTotal: entreesRes.data.length,
        sortiesTotal: sortiesRes.data.length,
      });

      setLowStock(lowStockProducts);
      setChartData(topProducts);

    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const pieData = [
    { name: 'Entrées', value: stats.entreesMois, color: '#10b981' },
    { name: 'Sorties', value: stats.sortiesMois, color: '#ef4444' },
  ];

  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold text-gray-900">Tableau de Bord</h1>
          <p className="text-gray-500 mt-1">Aperçu en temps réel</p>
        </div>

        {/* Filtre par période */}
        <div className="flex gap-2 bg-white rounded-2xl p-1 shadow-sm">
          {[
            { value: 'thisMonth', label: 'Ce Mois' },
            { value: 'lastMonth', label: 'Mois Préc.' },
            { value: 'thisYear', label: 'Cette Année' },
            { value: 'all', label: 'Tout' }
          ].map(item => (
            <button
              key={item.value}
              onClick={() => setPeriod(item.value)}
              className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                period === item.value 
                  ? 'bg-indigo-600 text-white shadow' 
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2.5 text-gray-500 hover:text-gray-700 transition"
          >
            <RefreshCw size={20} />
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-3xl shadow p-8">
          <p className="text-gray-500">Total Produits</p>
          <p className="text-5xl font-bold mt-4">{stats.totalProduits}</p>
        </div>

        <div className="bg-white rounded-3xl shadow p-8">
          <p className="text-gray-500">Stock Total</p>
          <p className="text-5xl font-bold mt-4 text-indigo-600">{stats.stockTotal}</p>
        </div>

        <div className="bg-white rounded-3xl shadow p-8">
          <p className="text-gray-500">Valeur du Stock</p>
          <p className="text-5xl font-bold mt-4 text-emerald-600">
            {stats.valeurStock.toLocaleString()} DA
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow p-8">
          <p className="text-gray-500">Mouvements ({period === 'all' ? 'Total' : 'Période'})</p>
          <p className="text-5xl font-bold mt-4">{stats.entreesMois + stats.sortiesMois}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-5 gap-8">
        {/* Histogramme */}
        <div className="xl:col-span-3 bg-white rounded-3xl shadow p-8">
          <h3 className="text-xl font-semibold mb-6">Top Produits en Stock</h3>
          <ResponsiveContainer width="100%" height={380}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="stock" fill="#1e40af" radius={[10, 10, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Camembert */}
        <div className="xl:col-span-2 bg-white rounded-3xl shadow p-8">
          <h3 className="text-xl font-semibold mb-6">Mouvements sur la période</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={85}
                outerRadius={130}
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Alertes Stock Faible */}
      {lowStock.length > 0 && (
        <div className="bg-white rounded-3xl shadow p-8">
          <h3 className="text-xl font-semibold mb-6 flex items-center gap-3 text-orange-700">
            <AlertTriangle size={26} /> Produits en Stock Critique
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {lowStock.map(p => (
              <div key={p.id} className="bg-orange-50 p-6 rounded-2xl">
                <p className="font-medium">{p.designation}</p>
                <p className="text-sm text-gray-500">{p.numProduit}</p>
                <p className="text-4xl font-bold text-orange-600 mt-4">{p.stock} <span className="text-xl">unités</span></p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}