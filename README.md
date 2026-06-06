# React App Starter

A clean 3-page React app built with Vite. Run it locally or serve the bundle across your network.

## Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:5173` — or any device on your network at `http://<your-ip>:5173`

## Build & Preview (Production Bundle)

```bash
npm run build       # Generates dist/ folder
npm run preview     # Serves dist/ on your network
```

Preview runs at `http://localhost:4173` — accessible from any device on the same network at `http://<your-ip>:4173`

## Pages

| Route | Page |
|-------|------|
| `/` | Home — hero section + feature cards |
| `/about` | About — tech stack + description |
| `/contact` | Contact — working form with success state |

## Project Structure

```
src/
├── main.jsx          # Entry point
├── App.jsx           # Router + layout
├── index.css         # Global CSS variables & resets
├── App.css
├── components/
│   ├── Navbar.jsx    # Fixed nav with active links
│   └── Navbar.css
└── pages/
    ├── Home.jsx / Home.css
    ├── About.jsx / About.css
    └── Contact.jsx / Contact.css
```
