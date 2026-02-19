# Integracion con HubSpot I: Practicum

Este repositorio contiene la implementación de una aplicación **Node.js** diseñada para integrar un flujo de admisiones universitarias (Bot de IA) con **HubSpot CRM** utilizando objetos personalizados (Custom Objects).

## Información del Proyecto
- **Estudiante:** Alex Saya
- **Objetivo:** Capturar solicitudes de aspirantes desde un bot y almacenarlas como registros en un Custom Object de HubSpot para trazabilidad operativa.
- **Tecnologías:** Node.js, Express, Axios, Pug, HubSpot API.

---

## 🔗 Enlace al Custom Object
Puedes visualizar los registros creados por la aplicación en el siguiente enlace:
[Ver registros en HubSpot](https://app.hubspot.com/contacts/51097885/objects/2-57880291/views/all/list?prefetch=)

---

## Estructura del Proyecto
El proyecto sigue la estructura obligatoria solicitada:

```text
.
├── public/
│   └── css/
│       └── style.css      # Estilos básicos de la aplicación
├── views/
│   ├── homepage.pug       # Tabla de visualización de registros
│   └── updates.pug        # Formulario de creación de registros
├── .env                   # Variables de entorno (Token de acceso)
├── .gitignore             # Exclusión de node_modules y .env
├── index.js               # Servidor Express y lógica de API
├── package.json           # Dependencias y scripts
└── README.md              # Documentación del proceso