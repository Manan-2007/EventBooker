export const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    // Adjust for timezone if needed, but assuming dateStr is YYYY-MM-DD
    // If it's a pure date string "2026-08-01", parsing as UTC might be safer or just string manipulation
    // String manipulation is safest for YYYY-MM-DD to avoid timezone shifts
    if (dateStr.includes('-') && dateStr.length === 10) {
        const [year, month, day] = dateStr.split('-');
        return `${day}/${month}/${year}`;
    }
    // Fallback for full ISO dates
    return new Intl.DateTimeFormat('en-GB', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
    }).format(date);
};

export const formatTime = (timeStr) => {
    if (!timeStr) return '';
    // timeStr expected "HH:MM" (24h)
    const [hours, minutes] = timeStr.split(':');
    const h = parseInt(hours, 10);
    const suffix = h >= 12 ? 'PM' : 'AM';
    const h12 = h % 12 || 12;
    return `${h12}:${minutes} ${suffix}`;
};
