// import { useState } from 'react';
// import ProduitList from './components/ProduitList';
// import './App.css';

// function App() {
//   const [activeTab, setActiveTab] = useState('stock');

//   return (
//     <div className="min-h-screen bg-gray-50">
//       {/* Header */}
//       <nav className="bg-indigo-700 text-white shadow-lg">
//         <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
//           <div className="flex items-center gap-3">
//             <h1 className="text-3xl font-bold">Projet14 - Gestion de Stock</h1>
//           </div>
//           <div className="flex gap-2 text-sm">
//             <button 
//               onClick={() => setActiveTab('stock')}
//               className={`px-5 py-2 rounded-lg transition ${activeTab === 'stock' ? 'bg-white text-indigo-700 font-semibold' : 'hover:bg-indigo-600'}`}
//             >
//               État de Stock
//             </button>
//             <button 
//               onClick={() => setActiveTab('produits')}
//               className={`px-5 py-2 rounded-lg transition ${activeTab === 'produits' ? 'bg-white text-indigo-700 font-semibold' : 'hover:bg-indigo-600'}`}
//             >
//               Produits
//             </button>
//             <button 
//               onClick={() => setActiveTab('entrees')}
//               className={`px-5 py-2 rounded-lg transition ${activeTab === 'entrees' ? 'bg-white text-indigo-700 font-semibold' : 'hover:bg-indigo-600'}`}
//             >
//               Bons d'Entrée
//             </button>
//             <button 
//               onClick={() => setActiveTab('sorties')}
//               className={`px-5 py-2 rounded-lg transition ${activeTab === 'sorties' ? 'bg-white text-indigo-700 font-semibold' : 'hover:bg-indigo-600'}`}
//             >
//               Bons de Sortie
//             </button>
//           </div>
//         </div>
//       </nav>

//       <div className="max-w-7xl mx-auto px-6 py-8">
//         {activeTab === 'stock' && (
//           <div>
//             <h2 className="text-3xl font-bold mb-6 text-gray-800">État Actuel du Stock</h2>
//             <ProduitList />
//           </div>
//         )}

//         {activeTab === 'produits' && (
//           <div>
//             <h2 className="text-3xl font-bold mb-6 text-gray-800">Gestion des Produits</h2>
//             <p className="text-gray-500 mb-4">CRUD complet en cours de développement...</p>
//             <ProduitList />
//           </div>
//         )}

//         {activeTab === 'entrees' && (
//           <div>
//             <h2 className="text-3xl font-bold mb-6 text-gray-800">Bons d'Entrée</h2>
//             <p className="text-gray-500">Formulaire de création de bon d'entrée en cours...</p>
//           </div>
//         )}

//         {activeTab === 'sorties' && (
//           <div>
//             <h2 className="text-3xl font-bold mb-6 text-gray-800">Bons de Sortie</h2>
//             <p className="text-gray-500">Formulaire de création de bon de sortie en cours...</p>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// export default App;