import React, { useState, useEffect } from 'react';
import { adminService } from '../../services/adminService';

const OfferManagement = () => {
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDomain, setFilterDomain] = useState('ALL');
  const [sortBy, setSortBy] = useState('date'); // date, candidatures, title

  useEffect(() => {
    loadOffers();
  }, []);

  const loadOffers = async () => {
    try {
      setLoading(true);
      const data = await adminService.getAllOffers();
      setOffers(data);
      setError(null);
    } catch (error) {
      console.error('Erreur chargement offres:', error);
      setError('Erreur lors du chargement des offres');
    } finally {
      setLoading(false);
    }
  };

  // Extraire les domaines uniques
  const uniqueDomains = [...new Set(offers.map(o => o.domaine))].filter(Boolean);

  // Filtrage et tri
  const filteredAndSortedOffers = offers
    .filter(offer => {
      const matchesSearch = 
        offer.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        offer.entreprise?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        offer.location?.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesDomain = filterDomain === 'ALL' || offer.domaine === filterDomain;
      
      return matchesSearch && matchesDomain;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'date':
          return new Date(b.createdAt) - new Date(a.createdAt);
        case 'candidatures':
          return (b.nombreCandidatures || 0) - (a.nombreCandidatures || 0);
        case 'title':
          return (a.title || '').localeCompare(b.title || '');
        default:
          return 0;
      }
    });

  // Statistiques
  const stats = {
    total: offers.length,
    totalCandidatures: offers.reduce((sum, o) => sum + (o.nombreCandidatures || 0), 0),
    avgCandidatures: offers.length > 0 
      ? (offers.reduce((sum, o) => sum + (o.nombreCandidatures || 0), 0) / offers.length).toFixed(1)
      : 0,
    domains: uniqueDomains.length
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', { 
      day: '2-digit', 
      month: 'short', 
      year: 'numeric' 
    });
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-600">
        {error}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">📝 Gestion des Offres</h2>
          <p className="text-gray-600 mt-1">{filteredAndSortedOffers.length} offre(s)</p>
        </div>
        <button
          onClick={loadOffers}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2 shadow-md"
        >
          <span>🔄</span>
          Actualiser
        </button>
      </div>

      {/* Statistiques rapides */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between mb-2">
            <span className="text-3xl">📝</span>
            <span className="text-sm opacity-80">Total</span>
          </div>
          <p className="text-4xl font-bold">{stats.total}</p>
          <p className="text-sm mt-1 opacity-90">Offres publiées</p>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between mb-2">
            <span className="text-3xl">📨</span>
            <span className="text-sm opacity-80">Total</span>
          </div>
          <p className="text-4xl font-bold">{stats.totalCandidatures}</p>
          <p className="text-sm mt-1 opacity-90">Candidatures</p>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between mb-2">
            <span className="text-3xl">📊</span>
            <span className="text-sm opacity-80">Moyenne</span>
          </div>
          <p className="text-4xl font-bold">{stats.avgCandidatures}</p>
          <p className="text-sm mt-1 opacity-90">Candidatures/offre</p>
        </div>

        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between mb-2">
            <span className="text-3xl">🏷️</span>
            <span className="text-sm opacity-80">Total</span>
          </div>
          <p className="text-4xl font-bold">{stats.domains}</p>
          <p className="text-sm mt-1 opacity-90">Domaines</p>
        </div>
      </div>

      {/* Filtres */}
      <div className="bg-white rounded-lg shadow p-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Recherche */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              🔍 Rechercher
            </label>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Titre, entreprise, ville..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Filtre domaine */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              🏷️ Domaine
            </label>
            <select
              value={filterDomain}
              onChange={(e) => setFilterDomain(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="ALL">Tous les domaines</option>
              {uniqueDomains.map(domain => (
                <option key={domain} value={domain}>{domain}</option>
              ))}
            </select>
          </div>

          {/* Tri */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              🔄 Trier par
            </label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="date">Date (plus récent)</option>
              <option value="candidatures">Nombre de candidatures</option>
              <option value="title">Titre (A-Z)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Liste des offres */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Offre
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Entreprise
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Domaine
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Localisation
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Durée
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Candidatures
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredAndSortedOffers.map((offer) => (
                <tr key={offer.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center text-white">
                        <span className="text-lg">📝</span>
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">
                          {offer.title || 'Sans titre'}
                        </div>
                        <div className="text-sm text-gray-500">
                          ID: {offer.id}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      🏢 {offer.entreprise || 'N/A'}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                      {offer.domaine || 'N/A'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    📍 {offer.location || 'N/A'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    ⏱️ {offer.duration || 'N/A'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    📅 {formatDate(offer.createdAt)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center">
                    <span className="inline-flex items-center justify-center px-3 py-1 rounded-full text-sm font-semibold bg-purple-100 text-purple-800">
                      📨 {offer.nombreCandidatures || 0}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredAndSortedOffers.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            <span className="text-6xl mb-4 block">📝</span>
            <p className="text-xl mb-2">Aucune offre trouvée</p>
            <p className="text-sm">
              {searchTerm || filterDomain !== 'ALL' 
                ? 'Essayez de modifier vos critères de recherche' 
                : 'Aucune offre publiée'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default OfferManagement;