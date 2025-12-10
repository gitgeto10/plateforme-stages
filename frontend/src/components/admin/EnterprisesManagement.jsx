import React, { useState, useEffect } from 'react';
import adminService from '../../services/adminService'; // ✅ Import par défaut

const EnterprisesManagement = () => {
    const [enterprises, setEnterprises] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        loadEnterprises();
    }, []);

    const loadEnterprises = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await adminService.getAllEnterprises(); // ✅ Utilisation correcte
            console.log('Entreprises chargées:', data);
            setEnterprises(data || []);
        } catch (err) {
            console.error('Erreur chargement entreprises:', err);
            setError('Impossible de charger les entreprises');
        } finally {
            setLoading(false);
        }
    };

    const filteredEnterprises = enterprises.filter(enterprise =>
        enterprise.nomEntreprise?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        enterprise.email?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) {
        return (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>
                <div style={{ textAlign: 'center' }}>
                    <div style={{ 
                        border: '4px solid #f3f3f3',
                        borderTop: '4px solid #3498db',
                        borderRadius: '50%',
                        width: '50px',
                        height: '50px',
                        animation: 'spin 1s linear infinite',
                        margin: '0 auto 20px'
                    }}></div>
                    <p>Chargement des entreprises...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div style={{ padding: '40px', textAlign: 'center' }}>
                <div style={{ 
                    backgroundColor: '#fee', 
                    border: '1px solid #fcc',
                    borderRadius: '8px',
                    padding: '20px',
                    maxWidth: '500px',
                    margin: '0 auto'
                }}>
                    <p style={{ color: '#c00', fontSize: '18px', marginBottom: '15px' }}>⚠️ {error}</p>
                    <button
                        onClick={loadEnterprises}
                        style={{
                            padding: '10px 20px',
                            backgroundColor: '#dc3545',
                            color: 'white',
                            border: 'none',
                            borderRadius: '5px',
                            cursor: 'pointer'
                        }}
                    >
                        🔄 Réessayer
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div style={{ padding: '20px', maxWidth: '1400px', margin: '0 auto' }}>
            {/* Header */}
            <div style={{ marginBottom: '30px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                    <div>
                        <h1 style={{ fontSize: '28px', fontWeight: 'bold', margin: '0 0 10px 0' }}>
                            🏢 Gestion des Entreprises
                        </h1>
                        <p style={{ color: '#666', margin: 0 }}>
                            Total : <strong style={{ color: '#4285f4' }}>{enterprises.length}</strong> entreprise(s)
                        </p>
                    </div>
                    <button
                        onClick={loadEnterprises}
                        style={{
                            padding: '10px 20px',
                            backgroundColor: '#4285f4',
                            color: 'white',
                            border: 'none',
                            borderRadius: '8px',
                            cursor: 'pointer',
                            fontSize: '14px'
                        }}
                    >
                        🔄 Actualiser
                    </button>
                </div>

                {/* Barre de recherche */}
                <input
                    type="text"
                    placeholder="🔍 Rechercher une entreprise..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    style={{
                        width: '100%',
                        padding: '12px 20px',
                        border: '1px solid #ddd',
                        borderRadius: '8px',
                        fontSize: '14px',
                        boxSizing: 'border-box'
                    }}
                />
            </div>

            {/* Statistiques */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '30px' }}>
                <div style={{ 
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    borderRadius: '12px',
                    padding: '24px',
                    color: 'white'
                }}>
                    <p style={{ margin: '0 0 8px 0', fontSize: '14px', opacity: 0.9 }}>Total Entreprises</p>
                    <p style={{ margin: 0, fontSize: '32px', fontWeight: 'bold' }}>{enterprises.length}</p>
                </div>
                <div style={{ 
                    background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                    borderRadius: '12px',
                    padding: '24px',
                    color: 'white'
                }}>
                    <p style={{ margin: '0 0 8px 0', fontSize: '14px', opacity: 0.9 }}>Entreprises Actives</p>
                    <p style={{ margin: 0, fontSize: '32px', fontWeight: 'bold' }}>
                        {enterprises.filter(e => e.active).length}
                    </p>
                </div>
                <div style={{ 
                    background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
                    borderRadius: '12px',
                    padding: '24px',
                    color: 'white'
                }}>
                    <p style={{ margin: '0 0 8px 0', fontSize: '14px', opacity: 0.9 }}>Total Offres</p>
                    <p style={{ margin: 0, fontSize: '32px', fontWeight: 'bold' }}>
                        {enterprises.reduce((sum, e) => sum + (e.nombreOffres || 0), 0)}
                    </p>
                </div>
            </div>

            {/* Table */}
            <div style={{ backgroundColor: 'white', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', overflow: 'hidden' }}>
                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white' }}>
                                <th style={{ padding: '16px', textAlign: 'left', fontWeight: '600' }}>ID</th>
                                <th style={{ padding: '16px', textAlign: 'left', fontWeight: '600' }}>Entreprise</th>
                                <th style={{ padding: '16px', textAlign: 'left', fontWeight: '600' }}>Email</th>
                                <th style={{ padding: '16px', textAlign: 'center', fontWeight: '600' }}>Statut</th>
                                <th style={{ padding: '16px', textAlign: 'center', fontWeight: '600' }}>Offres</th>
                                <th style={{ padding: '16px', textAlign: 'center', fontWeight: '600' }}>Candidatures</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredEnterprises.length === 0 ? (
                                <tr>
                                    <td colSpan="6" style={{ padding: '40px', textAlign: 'center', color: '#999' }}>
                                        {searchTerm ? (
                                            <>🔍 Aucune entreprise trouvée pour "{searchTerm}"</>
                                        ) : (
                                            <>📭 Aucune entreprise enregistrée</>
                                        )}
                                    </td>
                                </tr>
                            ) : (
                                filteredEnterprises.map((enterprise, index) => (
                                    <tr 
                                        key={enterprise.id}
                                        style={{ 
                                            backgroundColor: index % 2 === 0 ? 'white' : '#f9f9f9',
                                            borderBottom: '1px solid #eee'
                                        }}
                                    >
                                        <td style={{ padding: '16px', fontWeight: '500' }}>#{enterprise.id}</td>
                                        <td style={{ padding: '16px' }}>
                                            <span style={{ marginRight: '8px' }}>🏢</span>
                                            <strong>{enterprise.nomEntreprise || 'N/A'}</strong>
                                        </td>
                                        <td style={{ padding: '16px', color: '#666' }}>
                                            📧 {enterprise.email || 'N/A'}
                                        </td>
                                        <td style={{ padding: '16px', textAlign: 'center' }}>
                                            <span style={{
                                                padding: '6px 12px',
                                                borderRadius: '20px',
                                                fontSize: '12px',
                                                fontWeight: '500',
                                                backgroundColor: enterprise.active ? '#d4edda' : '#f8d7da',
                                                color: enterprise.active ? '#155724' : '#721c24'
                                            }}>
                                                {enterprise.active ? '✅ Actif' : '❌ Inactif'}
                                            </span>
                                        </td>
                                        <td style={{ padding: '16px', textAlign: 'center' }}>
                                            <span style={{
                                                padding: '6px 12px',
                                                borderRadius: '20px',
                                                backgroundColor: '#e3f2fd',
                                                color: '#1976d2',
                                                fontWeight: '600',
                                                fontSize: '12px'
                                            }}>
                                                📄 {enterprise.nombreOffres || 0}
                                            </span>
                                        </td>
                                        <td style={{ padding: '16px', textAlign: 'center' }}>
                                            <span style={{
                                                padding: '6px 12px',
                                                borderRadius: '20px',
                                                backgroundColor: '#f3e5f5',
                                                color: '#7b1fa2',
                                                fontWeight: '600',
                                                fontSize: '12px'
                                            }}>
                                                👥 {enterprise.nombreCandidatures || 0}
                                            </span>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Footer */}
            {filteredEnterprises.length > 0 && (
                <div style={{ marginTop: '20px', textAlign: 'center', color: '#666', fontSize: '14px' }}>
                    Affichage de {filteredEnterprises.length} entreprise(s) sur {enterprises.length}
                </div>
            )}
        </div>
    );
};

export default EnterprisesManagement;