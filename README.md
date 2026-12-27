# Online LR

Online LR is a web application for managing transport operations, LR (Lorry Receipt) records, billing, and related business workflows.

## Purpose

The goal is to bring day-to-day transport and billing work into one place, making it easier to manage shipment information and follow business processes from start to finish.

Planned areas include:

- **LR and consignment management** - record and manage transport/LR details.
- **Transport operations** - organize transport activity and follow operational progress.
- **Billing** - manage transport billing information and its status.
- **Business workflows** - coordinate the related steps involved in running the business.

These describe the intended product direction; the features are not implemented yet. The current application is an initial React starter screen.

## Tech stack

- React 19
- Vite 7
- JavaScript (ES modules)

## Getting started

Install the dependencies and start the development server:

```bash
npm install
npm run dev
```

The development server uses port **3000** by default. Open the local URL printed by Vite in your terminal.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server. |
| `npm run build` | Create a production build in `dist/`. |
| `npm run preview` | Preview the production build locally. |

## Project structure

```text
.
├── index.html        # Vite HTML entry point
├── src/
│   ├── App.jsx       # Main React application
│   ├── main.jsx      # React entry point
│   └── style.css     # Application styles
├── vite.config.js    # Vite configuration
└── package.json      # Dependencies and scripts
```

## Current status

This repository is an early frontend foundation. It does not yet include transport or billing workflows, a backend, a database, or authentication.
