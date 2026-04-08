const express = require('express');
const path = require('path');
const fs = require('fs');
const { createClient } = require('@supabase/supabase-js');
const app = express();
const PORT = process.env.PORT || 3000;

const SUPABASE_URL = 'https://nkxkciqgklvxuwkfzetf.supabase.co';
const SUPABASE_KEY = 'sb_publishable_rs_9TBx3FFBZlDmxWK3JtQ_-Y9_izmJ';
const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

app.use(express.json({ limit: '50mb' }));
app.use(express.static(path.join(__dirname, 'public')));

const DATA_DIR = path.join(__dirname, 'data');
const DATA_FILE = path.join(DATA_DIR, 'services.json');

if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR);
}
if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, '[]');
}

app.get('/api/services', (req, res) => {
    try {
        const rawData = fs.readFileSync(DATA_FILE, 'utf8');
        res.json(JSON.parse(rawData));
    } catch (e) {
        res.status(500).json({ error: 'Failed to read data' });
    }
});

app.post('/api/services', (req, res) => {
    try {
        const newService = req.body;
        const rawData = fs.readFileSync(DATA_FILE, 'utf8');
        const services = JSON.parse(rawData);

        newService.id = 'custom_' + Date.now();
        services.push(newService);

        fs.writeFileSync(DATA_FILE, JSON.stringify(services, null, 2));
        res.status(201).json(newService);
    } catch (e) {
        console.error(e);
        res.status(500).json({ error: 'Failed to save data' });
    }
});

app.delete('/api/services/:id', (req, res) => {
    try {
        const idToDelete = req.params.id;
        const rawData = fs.readFileSync(DATA_FILE, 'utf8');
        let services = JSON.parse(rawData);

        const initialLength = services.length;
        services = services.filter(s => s.id !== idToDelete);

        if (services.length === initialLength) {
            return res.status(404).json({ error: 'Услуга не найдена' });
        }

        fs.writeFileSync(DATA_FILE, JSON.stringify(services, null, 2));
        res.json({ message: 'Услуга удалена' });
    } catch (e) {
        console.error(e);
        res.status(500).json({ error: 'Ошибка при удалении' });
    }
});


app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'pages', 'index.html'));
});

app.get('/auth', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'pages', 'auth.html'));
});

app.get('/profile', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'pages', 'profile.html'));
});

app.get('/services', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'pages', 'services.html'));
});

app.get('/about', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'pages', 'about.html'));
});

app.get('/service-info', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'pages', 'service_info.html'));
});

app.get('/cart', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'pages', 'cart.html'));
});

app.get('/gallery', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'pages', 'gallery.html'));
});

app.get('/contacts', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'pages', 'contacts.html'));
});

app.get('/admin', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'pages', 'admin.html'));
});

process.on('uncaughtException', (err) => {
    console.error('CRITICAL: Uncaught Exception:', err);
});

process.on('unhandledRejection', (reason, promise) => {
    console.error('CRITICAL: Unhandled Rejection at:', promise, 'reason:', reason);
});

app.listen(PORT, (err) => {
    if (err) {
        console.error('Failed to start server:', err);
        process.exit(1);
    }
    console.log(`
    Главная:  http://localhost:${PORT}
    `);
});