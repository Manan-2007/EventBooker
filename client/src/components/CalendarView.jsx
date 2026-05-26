import React from 'react';
import { formatTime } from '../utils/format';

const CalendarView = ({ bookings, onDateClick, currentMonth }) => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();

    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const firstDayOfMonth = new Date(year, month, 1).getDay();

    // Create array of days
    const days = [];
    for (let i = 0; i < firstDayOfMonth; i++) {
        days.push(null); // Empty slots for previous month
    }
    for (let i = 1; i <= daysInMonth; i++) {
        days.push(i);
    }

    // Group bookings by date
    const bookingsByDate = bookings.reduce((acc, booking) => {
        if (!acc[booking.date]) acc[booking.date] = [];
        acc[booking.date].push(booking);
        return acc;
    }, {});

    const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

    return (
        <div className="card">
            <h3 style={{ textAlign: 'center', marginBottom: '20px' }}>{monthNames[month]} {year}</h3>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '1px', background: '#E2E8F0', border: '1px solid #E2E8F0' }}>
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                    <div key={day} style={{ background: '#F8FAFC', padding: '10px', textAlign: 'center', fontWeight: '600', fontSize: '0.9rem' }}>{day}</div>
                ))}

                {days.map((day, index) => {
                    const dateStr = day ? `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}` : null;
                    const dayBookings = dateStr ? bookingsByDate[dateStr] || [] : [];

                    return (
                        <div
                            key={index}
                            style={{
                                background: 'white',
                                minHeight: '100px',
                                padding: '5px',
                                cursor: day ? 'pointer' : 'default',
                                position: 'relative'
                            }}
                            onClick={() => day && onDateClick(dateStr)}
                        >
                            {day && (
                                <>
                                    <div style={{ fontWeight: 'bold', marginBottom: '5px', color: '#64748B' }}>{day}</div>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                                        {dayBookings.map((b, i) => (
                                            <div key={i} style={{
                                                fontSize: '0.7rem',
                                                background: '#FEF2F2',
                                                color: '#991B1B',
                                                padding: '2px 4px',
                                                borderRadius: '2px',
                                                overflow: 'hidden',
                                                whiteSpace: 'nowrap',
                                                textOverflow: 'ellipsis'
                                            }} title={`${formatTime(b.start_time)}-${formatTime(b.end_time)}: ${b.event_name} by ${b.club_name}`}>
                                                {formatTime(b.start_time)} - {b.event_name} <span style={{ opacity: 0.8, fontSize: '0.85em' }}>({b.club_name})</span>
                                            </div>
                                        ))}
                                    </div>
                                </>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default CalendarView;
