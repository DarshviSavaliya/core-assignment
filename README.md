# Core Assignment - Employee Management Dashboard

A responsive React-based employee management dashboard with a collapsible sidebar, filtering, pagination, and mobile-first design.

## Setup Instructions

### Prerequisites
- **Node.js** (v14 or higher)
- **npm** (v6 or higher)

### Installation

1. Navigate to the project directory:
   ```bash
   cd core-assignment
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```
   The app will open at [http://localhost:3000](http://localhost:3000) and reload when you make changes.

### Build for Production

To create an optimized production build:
```bash
npm run build
```

The build output will be in the `build/` folder, ready for deployment.

## Tech Stack Used

- **React** (18+) - UI framework
- **CSS3** - Styling and responsive design
  - Flexbox for layouts
  - Media queries for mobile responsiveness
  - CSS transitions for smooth animations
- **React Hooks** - State management (`useState`)
- **Create React App** - Project scaffolding and build tooling

## Key Features

- **Collapsible Sidebar** - Desktop and mobile-friendly navigation with smooth animations
- **Mobile Reopen Handle** - Floating button to reopen collapsed sidebar on mobile (translucent with backdrop blur)
- **Responsive Design** - Breakpoints at 768px and 1024px for optimal viewing on all devices
- **Employee Management** - Search, filter, and paginate through employee records
- **No horizontal scrolling** - Full viewport width utilization on mobile

## Assumptions Made

1. **No external API** - Employee data is static/mock; not fetched from a backend service
2. **Local React state** - State management uses React's built-in `useState` hook only (no Redux/Context API)
3. **Mobile breakpoint at 768px** - Below 768px is considered mobile; sidebar becomes fixed overlay
4. **Single-page app** - No routing or multi-page navigation; entire app on one page
5. **Modern browser support** - Uses CSS3 features (flexbox, backdrop-filter); assumes evergreen browsers
6. **No authentication** - App is open access with no login or permission checks
7. **Image assets included** - Logo and menu icons are provided in `src/images/` directory
8. **Font stack** - Uses system fonts (Segoe UI, Roboto, etc.) for cross-platform consistency

## Available Scripts

In the project directory, you can run:

- `npm start` - Run development server (Opens at [http://localhost:3000](http://localhost:3000))
- `npm test` - Run tests in watch mode
- `npm run build` - Create production build
- `npm run eject` - Eject from Create React App (irreversible)
