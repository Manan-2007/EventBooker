import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import CalendarView from '../components/CalendarView';
import { formatDate, formatTime } from '../utils/format';

const AdminHallView = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [hall, setHall] = useState(null);
    const [bookings, setBookings] = useState([]);
    const [month, setMonth] = useState(new Date());
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchHall = async () => {
            try {
                const { data } = await api.get(`/halls/${id}`);
                setHall(data);
            } catch (err) {
                console.error("Failed to fetch hall", err);
                navigate('/admin');
            }
        };
        fetchHall();
    }, [id, navigate]);

    useEffect(() => {
        if (!hall) return;

        const fetchBookings = async () => {
            try {
                const year = month.getFullYear();
                const m = month.getMonth() + 1;
                const start_date = `${year}-${String(m).padStart(2, '0')}-01`;
                const end_date = `${year}-${String(m).padStart(2, '0')}-31`;

                const { data } = await api.get(`/bookings?hall_id=${id}&start_date=${start_date}&end_date=${end_date}`);
                setBookings(data);
            } catch (err) {
                console.error("Failed to fetch bookings", err);
            } finally {
                setLoading(false);
            }
        };
        fetchBookings();
    }, [id, month, hall]);

    if (loading || !hall) return <div>Loading...</div>;

    return (
        <div>
            <button onClick={() => navigate('/admin')} className="btn" style={{ marginBottom: '20px', paddingLeft: 0, color: 'var(--primary)' }}>
                &larr; Back to Dashboard
            </button>

            <div className="card" style={{ marginBottom: '30px' }}>
                <h2 style={{ color: 'var(--secondary)', marginBottom: '5px' }}>{hall.name} - Master Schedule</h2>
                <div style={{ color: 'var(--text-light)' }}>{hall.building} | Cap: {hall.capacity}</div>
            </div>

            <CalendarView
                bookings={bookings}
                onDateClick={() => { }}
                currentMonth={month}
            />

            <div style={{ marginTop: '20px', display: 'flex', gap: '10px', justifyContent: 'center' }}>
                <button
                    className="btn"
                    onClick={() => setMonth(new Date(month.setMonth(month.getMonth() - 1)))}
                >
                    &larr; Prev Month
                </button>
                <button
                    className="btn"
                    onClick={() => setMonth(new Date(month.setMonth(month.getMonth() + 1)))}
                >
                    Next Month &rarr;
                </button>
            </div>
        </div>
    );
};

export default AdminHallView;
