# UI - React Application

A simple React application that displays information fetched from the backend API.

## Features

- React 18
- Home page with API data display
- Automatic data fetching on page load
- Refresh button to reload data
- Error handling with retry functionality
- Responsive design with modern UI

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Backend server running on `http://localhost:3001`

## Installation

1. Navigate to the ui directory:
```bash
cd ui
```

2. Install dependencies:
```bash
npm install
```

## Running the Application

Start the development server:
```bash
npm start
```

The application will open in your browser at `http://localhost:3000`

## Building for Production

Create a production build:
```bash
npm run build
```

The build folder will contain the optimized production files.

## How It Works

1. The app automatically fetches data from the backend API (`/api/info`) when the page loads
2. Displays the information received from the backend including:
   - Server message
   - Server name and version
   - Server status
   - Timestamp
3. Provides a "Refresh Data" button to manually reload the information
4. Shows loading state while fetching data
5. Displays error messages with a retry button if the fetch fails

## Important Notes

- Make sure the backend server is running on `http://localhost:3001` before starting the UI
- The app uses a proxy configuration to handle API calls during development
