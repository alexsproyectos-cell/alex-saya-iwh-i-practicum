require('dotenv').config();
const express = require('express');
const axios = require('axios');
const app = express();

app.set('view engine', 'pug');
app.use(express.static(__dirname + '/public'));
app.use(express.urlencoded({ extended: true }));

// Reemplaza con tu ID de objeto (ej: "2-27351185")
const OBJECT_ID = '2-57880291';

// RUTA 1: Listar registros
app.get('/', async (req, res) => {
    const url = `https://api.hubapi.com/crm/v3/objects/${OBJECT_ID}?properties=name,programa_interes,canal_origen`;
    const headers = { Authorization: `Bearer ${process.env.ACCESS_TOKEN}` };
    try {
        const resp = await axios.get(url, { headers });
        res.render('homepage', { data: resp.data.results });
    } catch (error) {
        console.error(error);
    }
});

// RUTA 2: Formulario
app.get('/update-cobj', (req, res) => {
    res.render('updates', { title: 'Update Custom Object Form | Integrating With HubSpot I Practicum' });
});

// RUTA 3: Crear registro y Redireccionar
app.post('/update-cobj', async (req, res) => {
    const url = `https://api.hubapi.com/crm/v3/objects/${OBJECT_ID}`;
    const headers = { Authorization: `Bearer ${process.env.ACCESS_TOKEN}` };
    const payload = {
        properties: {
            name: req.body.name,
            programa_interes: req.body.programa_interes,
            canal_origen: req.body.canal_origen
        }
    };
    try {
        await axios.post(url, payload, { headers });
        res.redirect('/');
    } catch (error) {
        console.error(error);
    }
});

app.listen(3000, () => console.log('Listening on http://localhost:3000'));