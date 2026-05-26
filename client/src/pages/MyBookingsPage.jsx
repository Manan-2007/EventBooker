import { useEffect, useState } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { formatDate, formatTime } from '../utils/format';

const MyBookingsPage = () => {
    const { user } = useAuth();
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        if (user?.role === 'admin') {
            navigate('/admin');
            return;
        }

        const fetchMyBookings = async () => {
            try {
                // Fetch all bookings and filter client-side for "My Bookings" 
                // (Ideally server would support ?club_id=me but we updated API to filter by Club ID if passed or just fetch all)
                // Let's use the generic fetch and filter by user.id

                // Wait, I updated the API to support club_id query?
                // "if (req.query.club_id) ..." -> YES.

                const { data } = await api.get(`/bookings?club_id=${user.id}`);
                // Sort by date desc
                setBookings(data.sort((a, b) => new Date(b.date + 'T' + b.start_time) - new Date(a.date + 'T' + a.start_time)));
            } catch (err) {
                console.error("Failed to fetch my bookings", err);
            } finally {
                setLoading(false);
            }
        };
        if (user) {
            fetchMyBookings();
        }
    }, [user, navigate]);

    const handleCancel = async (bookingId) => {
        console.log("Attempting to cancel booking:", bookingId);
        if (!window.confirm("Are you sure you want to cancel this booking?")) {
            console.log("Cancellation aborted by user.");
            return;
        }

        try {
            console.log("Sending DELETE request...");
            await api.delete(`/bookings/${bookingId}`);
            console.log("DELETE success. Updating state...");
            setBookings(bookings.filter(b => b.id !== bookingId));
            alert("Booking cancelled successfully."); // Add explicit success feedback
        } catch (err) {
            console.error("Delete failed:", err);
            alert(err.response?.data?.error || "Failed to cancel booking");
        }
    };

    if (loading) return <div>Loading your bookings...</div>;

    return (
        <div>
            <h2 style={{ marginBottom: '30px', borderBottom: '2px solid #E2E8F0', paddingBottom: '10px' }}>My Bookings</h2>

            {bookings.length === 0 ? (
                <div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-light)', background: 'white', borderRadius: '8px', boxShadow: 'var(--shadow)' }}>
                    <p>You haven't made any bookings yet.</p>
                    <button onClick={() => navigate('/')} className="btn btn-primary" style={{ marginTop: '15px' }}>Find a Hall</button>
                </div>
            ) : (
                <div style={{ display: 'grid', gap: '20px' }}>
                    {bookings.map(booking => (
                        <div key={booking.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div>
                                <h3 style={{ fontSize: '1.2rem', color: 'var(--secondary)' }}>{booking.event_name || 'Untitled Event'}</h3>
                                <div style={{ color: 'var(--text-light)', marginTop: '5px' }}>
                                    <strong>Date:</strong> {formatDate(booking.date)} <span style={{ margin: '0 10px' }}>|</span>
                                    <strong>Time:</strong> {formatTime(booking.start_time)} - {formatTime(booking.end_time)}
                                </div>
                                <div style={{ fontSize: '0.9rem', color: 'var(--text-light)', marginTop: '5px' }}>
                                    {/* Hall ID is here, ideally we'd join Hall Name but API returns hall_id. 
                                        We could fetch hall map or just show ID/Button to view hall? 
                                        Actually API joins Club Name, not Hall Name explicitly in "SELECT b.*". 
                                        The GET route has "SELECT b.*, c.name as club_name". It doesn't join Hall.
                                        Let's just show "Hall ID: ..." or fetch halls context. 
                                        For simplicity right now: "Hall ID: {booking.hall_id}"
                                    */}
                                    Hall ID: {booking.hall_id}
                                </div>
                            </div>
                            <button
                                onClick={() => handleCancel(booking.id)}
                                className="btn"
                                style={{ background: '#FEE2E2', color: '#DC2626', border: '1px solid #FECACA' }}
                            >
                                Cancel Booking
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default MyBookingsPage;
