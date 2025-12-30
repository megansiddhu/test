
# Calendar Component

A reusable React calendar component built with TypeScript and Tailwind CSS.

## Installation


npm install


## Running the Application


npm run dev


Open [http://localhost:5173](http://localhost:5173) to view the calendar in your browser.

## Running Tests


npm test


## Usage


import Calendar from './components/Calendar';

function App() {
  return <Calendar date={new Date(2020, 2, 23)} />;
}


## Features

- Displays any month/year based on the provided date prop
- Highlights the selected date
- Properly aligns dates with day-of-week headers
- Handles leap years correctly
- Fully tested with Vitest and React Testing Library
- Styled with Tailwind CSS

## Project Structure


src/
├── components/
│   ├── Calendar.tsx          # Main calendar component
│   └── Calendar.test.tsx     # Component tests
├── utils/
│   └── dateUtils.ts          # Date calculation utilities
├── App.tsx                   # Demo application
└── main.tsx                  # Entry point


## Technologies

- React 19
- TypeScript
- Tailwind CSS v4
- Vitest
- React Testing Library
