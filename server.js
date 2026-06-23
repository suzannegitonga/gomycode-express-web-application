const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// Serve static files (CSS) from the 'public' folder
app.use(express.static(path.join(__dirname, 'public')));

// Set EJS as the template engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// ==========================================
// CUSTOM MIDDLEWARE: Check Working Hours
// ==========================================
app.use((req, res, next) => {
    // PRO-TIP: Add a query parameter to test the "closed" state without changing your PC clock
    // Example: http://localhost:3000/?test=closed
    if (req.query.test === 'closed') {
        return res.status(403).render('closed');
    }

    const now = new Date();
    const dayOfWeek = now.getDay(); // 0 (Sunday) to 6 (Saturday)
    const hour = now.getHours();    // 0 to 23

    // Check if it's Saturday (6) or Sunday (0)
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
    
    // Check if time is before 9 AM or 5 PM (17:00) or later
    const isOutsideHours = hour < 9 || hour >= 17;

    if (isWeekend || isOutsideHours) {
        // Block access and render the closed page
        return res.status(403).render('closed');
    }

    // If we are inside working hours, proceed to the routes
    next();
});

// ==========================================
// ROUTES
// ==========================================
app.get('/', (req, res) => {
    res.render('home', { title: 'Home' });
});

app.get('/services', (req, res) => {
    res.render('services', { title: 'Our Services' });
});

app.get('/contact', (req, res) => {
    res.render('contact', { title: 'Contact Us' });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});