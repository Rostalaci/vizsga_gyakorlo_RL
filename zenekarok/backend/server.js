
const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT;

app.use(cors());
app.use(express.json());

// Adatbázis kapcsolat
const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT
});

db.connect((err) => {
    if (err) {
        console.log('Adatbazis kapcsolodasi hiba:', err);
    } else {
        console.log('Sikeres adatbazis kapcsolat!');
    }
});

// 1. Zenekarok lekérdezése
app.get('/api/zenekar', (req, res) => {

    db.query('SELECT * FROM zenekarok', (err, eredmeny) => {

        if (err) {
            return res.status(500).json({
                uzenet: 'Adatbazis hiba!'
            });
        }

        res.status(200).json(eredmeny);

    });

});

// 2. Új zenekar hozzáadása
app.post('/api/ujzenekar', (req, res) => {

    const {
        nev,
        stilus_id,
        orszag,
        varos,
        aktiv_evek,
        tagok,
        legsikeresebb_album,
        kep_url
    } = req.body;

    if (!nev || !stilus_id || !orszag || !varos || !aktiv_evek || !tagok || !legsikeresebb_album || !kep_url) {
        return res.status(400).send('Hiányos adatok.');
    }

    db.query(
        'INSERT INTO zenekarok (nev, stilus_id, orszag, varos, aktiv_evek, tagok, legsikeresebb_album, kep_url) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
        [nev, stilus_id, orszag, varos, aktiv_evek, tagok, legsikeresebb_album, kep_url],
        (err, eredmeny) => {

            if (err) {
                return res.status(500).json({
                    uzenet: 'Sikertelen mentés!'
                });
            }

            res.status(201).json({
                id: eredmeny.insertId
            });

        }
    );

});

// 3. Zenei stilusok lekérdezése
app.get('/api/stilusok', (req, res) => {

    db.query('SELECT * FROM stilusok', (err, eredmeny) => {

        if (err) {
            return res.status(500).json({
                uzenet: 'Adatbazis hiba!'
            });
        }

        res.status(200).json(eredmeny);

    });

});

// Szerver indítása
app.listen(PORT, () => {
    console.log(`Szerver fut: http://localhost:${PORT}`);
});
