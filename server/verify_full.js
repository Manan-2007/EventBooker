// Native fetch is available in Node 18+
// Running verification...

const BASE_URL = 'http://localhost:5000/api';

async function verify() {
    console.log("Starting Verification...");

    // 1. Login as DIGIT
    console.log("\n1. Testing Login (DIGIT)...");
    try {
        const loginRes = await fetch(`${BASE_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: 'digit@gmail.com', password: 'digit' })
        });
        const loginData = await loginRes.json();

        if (loginRes.status === 200 && loginData.club.name === 'DIGIT') {
            console.log("PASS: Login Successful. Welcome " + loginData.club.name);
        } else {
            console.error("FAIL: Login Failed:", loginData);
            return;
        }

        const token = loginData.token;

        // 2. Book Carnegie Hall (ID 2 usually, need to confirm)
        // Let's assume ID 2 for Rockefeller/Carnegie.
        console.log("\n2. Testing Booking (Carnegie Hall)...");
        const bookingRes = await fetch(`${BASE_URL}/bookings`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({
                hall_id: 2,
                date: '2026-09-15',
                start_time: '14:00',
                end_time: '16:00',
                event_name: 'Tech Symposium'
            })
        });
        const bookingData = await bookingRes.json();

        if (bookingRes.status === 200) {
            console.log("PASS: Booking Successful. ID:", bookingData.id);
        } else {
            console.error("FAIL: Booking Failed:", bookingData);
        }

        // 3. Verify My Bookings
        console.log("\n3. Verifying My Bookings...");
        const myRes = await fetch(`${BASE_URL}/bookings?club_id=${loginData.club.id}`);
        const myData = await myRes.json();
        const found = myData.find(b => b.event_name === 'Tech Symposium');
        if (found) {
            console.log("PASS: Booking found in My Bookings.");
        } else {
            console.error("FAIL: Booking NOT found in My Bookings.");
        }

    } catch (err) {
        console.error("Verification Error:", err);
    }
}

verify();
