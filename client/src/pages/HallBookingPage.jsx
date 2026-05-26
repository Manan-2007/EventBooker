import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import CalendarView from '../components/CalendarView';
import { formatDate } from '../utils/format';

const HallBookingPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [hall, setHall] = useState(null);
    const [bookings, setBookings] = useState([]);

    // Calendar state
    const [month, setMonth] = useState(new Date());
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
    const [eventName, setEventName] = useState('');
    const [startTime, setStartTime] = useState('');
    const [endTime, setEndTime] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchHall = async () => {
            try {
                const { data } = await api.get(`/halls/${id}`);
                setHall(data);
            } catch (err) {
                console.error("Failed to fetch hall", err);
                navigate('/');
            }
        };
        fetchHall();
    }, [id, navigate]);

    useEffect(() => {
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
        if (id) {
            fetchBookings();
        }
    }, [id, month, success]);

    const handleBooking = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        if (startTime && endTime && startTime >= endTime) {
            setError('Start time must be before end time.');
            return;
        }

        try {
            await api.post('/bookings', {
                hall_id: id,
                date,
                start_time: startTime,
                end_time: endTime,
                event_name: eventName
            });
            setSuccess('Booking confirmed!');
            setEventName('');
            setStartTime('');
            setEndTime('');
        } catch (err) {
            setError(err.response?.data?.error || 'Booking failed');
        }
    };

    if (loading || !hall) return <div>Loading...</div>;

    return (
        <div>
            <button onClick={() => navigate('/')} className="btn" style={{ marginBottom: '20px', paddingLeft: 0, color: 'var(--primary)' }}>
                &larr; Back to Map
            </button>

            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) 2fr', gap: '30px' }}>

                {/* Left Column: Details & Booking */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <div className="card">
                        <h2 style={{ color: 'var(--secondary)', marginBottom: '5px' }}>{hall.name}</h2>
                        <div style={{ color: 'var(--text-light)', marginBottom: '15px' }}>{hall.building}</div>

                        <div style={{ display: 'flex', gap: '20px', marginBottom: '15px' }}>
                            <div>
                                <strong>Capacity:</strong> {hall.capacity}
                            </div>
                            <div>
                                <strong>Facilities:</strong> {hall.facilities}
                            </div>
                        </div>
                    </div>

                    <div className="card">
                        <h3 style={{ marginBottom: '15px' }}>Book this Hall</h3>
                        {error && <div style={{ color: 'var(--danger)', marginBottom: '10px', padding: '10px', background: '#FEE2E2', borderRadius: '4px' }}>{error}</div>}
                        {success && <div style={{ color: 'var(--success)', marginBottom: '10px', padding: '10px', background: '#D1FAE5', borderRadius: '4px' }}>{success}</div>}

                        <form onSubmit={handleBooking}>
                            <div style={{ marginBottom: '15px' }}>
                                <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Event Name</label>
                                <input
                                    type="text"
                                    className="input"
                                    placeholder="e.g. Annual General Meeting"
                                    value={eventName}
                                    onChange={e => setEventName(e.target.value)}
                                    required
                                />
                            </div>

                            <div style={{ marginBottom: '15px' }}>
                                <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Date</label>
                                <input
                                    type="date"
                                    className="input"
                                    value={date}
                                    onChange={e => setDate(e.target.value)}
                                    required
                                    min={new Date().toISOString().split('T')[0]}
                                />
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Start Time</label>
                                    <input
                                        type="time"
                                        className="input"
                                        value={startTime}
                                        onChange={e => setStartTime(e.target.value)}
                                        required
                                    />
                                </div>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>End Time</label>
                                    <input
                                        type="time"
                                        className="input"
                                        value={endTime}
                                        onChange={e => setEndTime(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>

                            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Confirm Booking</button>
                        </form>
                    </div>
                </div>

                {/* Right Column: Calendar & Schedule */}
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                        <button
                            className="btn"
                            style={{ padding: '5px 10px', fontSize: '0.8rem' }}
                            onClick={() => setMonth(new Date(month.setMonth(month.getMonth() - 1)))}
                        >
                            &larr; Prev
                        </button>
                        <button
                            className="btn"
                            style={{ padding: '5px 10px', fontSize: '0.8rem' }}
                            onClick={() => setMonth(new Date(month.setMonth(month.getMonth() + 1)))}
                        >
                            Next &rarr;
                        </button>
                    </div>
                    <CalendarView
                        bookings={bookings}
                        onDateClick={(d) => setDate(d)}
                        currentMonth={month}
                    />
                    <div style={{ marginTop: '10px', fontSize: '0.9rem', color: 'var(--text-light)', textAlign: 'center' }}>
                        * Click a date to select it for booking (Currently selected: {formatDate(date)})
                    </div>
                </div>

            </div>
        </div>
    );
};

export default HallBookingPage;
