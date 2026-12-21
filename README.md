# GramMap

A GIS-inspired web dashboard for rural land governance. Stage 5 adds a working request workflow (submit, approve, reject) and a reports page with charts and CSV export.

## Tech stack

- Frontend: React + Vite + JavaScript, plain CSS, Leaflet
- Backend: Go (standard library only)
- Map tiles: OpenStreetMap (free, no API key)

## Requirements

- Node.js 18 or newer, with npm
- Go 1.21 or newer
- Git
- Internet connection (for map tiles only)

## Installation and run

The frontend and backend run independently. Use two terminals. Start the backend first to see live data.

### Backend

```
cd backend
go run .
```

Run the tests:

```
go test
```

### Frontend

```
cd frontend
npm install
npm run dev
```

Open http://localhost:5173

If the backend is not running, the dashboard falls back to built-in sample data and shows a "Sample data" badge. Adding plots and deciding requests needs the backend.

Data is stored in memory, so it resets when the backend restarts. A database comes in a later stage.

## Pages

| Page | What it does |
| --- | --- |
| Dashboard | Summary cards (pending requests are live), map overview, latest plots, recent activity |
| Villages | Map plus village list. Pick a village to see its details and plots |
| Land Plots | Plot counts by status, search and filters, add-plot form |
| Requests | Filter by status, approve or reject pending requests, submit a new request. The sidebar shows the pending count |
| Reports | Bar charts for plots and requests, CSV export for plots and requests |
| My Profile | Gram Sevak details and a summary of the assigned villages. Open it from the header |

Navigation uses the URL hash (for example `#/requests`), so the browser back button and refresh work. An unknown address opens the dashboard.

## API

| Endpoint | Description |
| --- | --- |
| GET /api/health | Server status |
| GET /api/villages | Village list with coordinates |
| GET /api/plots | Land plot list, newest first |
| POST /api/plots | Add a plot. JSON body: village, area, owner. New plots start as Pending |
| GET /api/requests | Request list, newest first |
| POST /api/requests | Submit a request. JSON body: plotId, type, applicant. Starts as Pending |
| PATCH /api/requests/{id} | Decide a request. JSON body: status (Approved or Rejected). A decided request returns 409 |

## Project structure

```
GramMap/
├── frontend/
│   └── src/
│       ├── pages/        Dashboard, Villages, Plots, Requests, Reports,
│       │                 Profile, Placeholder
│       ├── components/   Sidebar, Header, ErrorBoundary, SummaryCard,
│       │                 RecentActivity, VillageOverview, MapView, VillageList,
│       │                 PlotFilters, PlotTable, AddPlotForm,
│       │                 RequestTable, RequestForm, BarList
│       ├── data/         sampleData.js (fallback data), profile.js
│       ├── utils/        csv.js (CSV building and download)
│       ├── styles/       one CSS file per area
│       ├── navigation.js hash-based page routing
│       ├── api.js        GET, POST and PATCH helpers
│       ├── App.jsx
│       └── main.jsx
├── backend/
│   ├── main.go              server, CORS, routes
│   ├── villages.go          village and plot data
│   ├── plots.go             GET and POST /api/plots
│   ├── requests.go          GET and POST /api/requests
│   ├── request_decision.go  PATCH /api/requests/{id}
│   ├── plots_test.go, requests_test.go
│   └── go.mod
└── README.md
```

## Planned next

PostgreSQL + PostGIS for real data and plot boundaries.
