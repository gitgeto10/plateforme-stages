import React from 'react';

const Statistics = ({ data, onRefresh }) => {
  if (!data) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Aucune donnée disponible</p>
      </div>
    );
  }

  const stats = [
    { 
      name: 'Total Comptes', 
      value: data.total, 
      color: 'from-blue-500 to-blue-600',
      icon: '👥',
      bgColor: 'bg-blue-50'
    },
    { 
      name: 'Comptes Actifs', 
      value: data.active, 
      color: 'from-green-500 to-green-600',
      icon: '✅',
      bgColor: 'bg-green-50'
    },
    { 
      name: 'Étudiants', 
      value: data.students, 
      color: 'from-purple-500 to-purple-600',
      icon: '🎓',
      bgColor: 'bg-purple-50'
    },
    { 
      name: 'Entreprises', 
      value: data.companies, 
      color: 'from-orange-500 to-orange-600',
      icon: '🏢',
      bgColor: 'bg-orange-50'
    },
    { 
      name: 'Administrateurs', 
      value: data.admins, 
      color: 'from-red-500 to-red-600',
      icon: '🛡️',
      bgColor: 'bg-red-50'
    }
  ];

  const activePercentage = data.total > 0 ? ((data.active / data.total) * 100).toFixed(1) : 0;

  return (
    <div className="space-y-8">
      {/* En-tête */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">📊 Statistiques Générales</h2>
        <button
          onClick={onRefresh}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
        >
          <span>🔄</span>
          Actualiser
        </button>
      </div>

      {/* Cartes de statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        {stats.map((stat, index) => (
          <div 
            key={index} 
            className={`${stat.bgColor} overflow-hidden shadow-lg rounded-xl transform transition-all duration-300 hover:scale-105 hover:shadow-xl`}
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`bg-gradient-to-br ${stat.color} rounded-lg p-3 shadow-md`}>
                  <span className="text-3xl">{stat.icon}</span>
                </div>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">{stat.name}</p>
                <p className="text-4xl font-bold text-gray-900">{stat.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Graphique de répartition */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-6">📈 Répartition des Comptes</h3>
        
        <div className="space-y-4">
          {/* Barre de progression */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-gray-700">Taux d'activation</span>
              <span className="text-sm font-bold text-green-600">{activePercentage}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
              <div 
                className="bg-gradient-to-r from-green-400 to-green-600 h-4 rounded-full transition-all duration-500"
                style={{ width: `${activePercentage}%` }}
              ></div>
            </div>
          </div>

          {/* Détails par rôle */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            <div className="border-l-4 border-purple-500 pl-4 py-2 bg-purple-50 rounded">
              <p className="text-sm text-gray-600">Étudiants</p>
              <p className="text-2xl font-bold text-purple-700">{data.students}</p>
              <p className="text-xs text-gray-500">
                {data.total > 0 ? ((data.students / data.total) * 100).toFixed(1) : 0}% du total
              </p>
            </div>
            
            <div className="border-l-4 border-orange-500 pl-4 py-2 bg-orange-50 rounded">
              <p className="text-sm text-gray-600">Entreprises</p>
              <p className="text-2xl font-bold text-orange-700">{data.companies}</p>
              <p className="text-xs text-gray-500">
                {data.total > 0 ? ((data.companies / data.total) * 100).toFixed(1) : 0}% du total
              </p>
            </div>
            
            <div className="border-l-4 border-red-500 pl-4 py-2 bg-red-50 rounded">
              <p className="text-sm text-gray-600">Administrateurs</p>
              <p className="text-2xl font-bold text-red-700">{data.admins}</p>
              <p className="text-xs text-gray-500">
                {data.total > 0 ? ((data.admins / data.total) * 100).toFixed(1) : 0}% du total
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Informations supplémentaires */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h4 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <span>✅</span> Comptes Actifs
          </h4>
          <div className="space-y-2">
            <p className="text-3xl font-bold text-green-600">{data.active}</p>
            <p className="text-sm text-gray-500">sur {data.total} comptes au total</p>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h4 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <span>⏸️</span> Comptes Inactifs
          </h4>
          <div className="space-y-2">
            <p className="text-3xl font-bold text-red-600">{data.total - data.active}</p>
            <p className="text-sm text-gray-500">
              {data.total > 0 ? (((data.total - data.active) / data.total) * 100).toFixed(1) : 0}% des comptes
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Statistics;