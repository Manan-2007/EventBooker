import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const AdminDashboard = () => {
    const [halls, setHalls] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchHalls = async () => {
            try {
                const { data } = await api.get('/halls');
                setHalls(data);
            } catch (err) {
                console.error("Failed to fetch halls", err);
            } finally {
                setLoading(false);
            }
        };
        fetchHalls();
    }, []);

    const buildings = halls.reduce((acc, hall) => {
        if (!acc[hall.building]) {
            acc[hall.building] = [];
        }
        acc[hall.building].push(hall);
        return acc;
    }, {});

    if (loading) return <div>Loading campus map...</div>;

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px', borderBottom: '2px solid #E2E8F0', paddingBottom: '10px' }}>
                <h2>Admin Dashboard</h2>
                <div style={{ fontSize: '0.9rem', color: 'var(--text-light)', background: '#FEF2F2', padding: '5px 10px', borderRadius: '4px', border: '1px solid #FECACA', color: '#991B1B' }}>
                    Admin Mode
                </div>
            </div>
            <p style={{ marginBottom: '20px', color: 'var(--text-light)' }}>Select a hall to view its master calendar.</p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
                {Object.entries(buildings).map(([buildingName, buildingHalls]) => (
                    <div key={buildingName} className="card" style={{ borderTop: '4px solid var(--primary)' }}>
                        <h3 style={{ marginBottom: '20px', color: 'var(--secondary)' }}>{buildingName}</h3>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))', gap: '15px' }}>
                            {buildingHalls.map(hall => (
                                <button
                                    key={hall.id}
                                    onClick={() => navigate(`/admin/hall/${hall.id}`)}
                                    style={{
                                        padding: '15px',
                                        borderRadius: '8px',
                                        border: '1px solid #E2E8F0',
                                        background: '#F8FAFC',
                                        cursor: 'pointer',
                                        transition: 'all 0.2s',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        alignItems: 'center',
                                        gap: '5px'
                                    }}
                                    onMouseOver={(e) => {
                                        e.currentTarget.style.transform = 'translateY(-2px)';
                                        e.currentTarget.style.borderColor = 'var(--primary)';
                                        e.currentTarget.style.boxShadow = 'var(--shadow)';
                                    }}
                                    onMouseOut={(e) => {
                                        e.currentTarget.style.transform = 'translateY(0)';
                                        e.currentTarget.style.borderColor = '#E2E8F0';
                                        e.currentTarget.style.boxShadow = 'none';
                                    }}
                                >
                                    <div style={{ fontWeight: '600', color: 'var(--primary)' }}>{hall.name}</div>
                                    <div style={{ fontSize: '0.8rem', color: 'var(--text-light)' }}>Cap: {hall.capacity}</div>
                                </button>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default AdminDashboard;
