# Coding Conf 2025 - Ticket Generator

A modern, interactive ticket generator application for the Coding Conf 2025 conference. Built with React, Vite, and Tailwind CSS.

## Features

- **Interactive Form**: User-friendly form with real-time validation
- **File Upload**: Drag-and-drop or click to upload avatar images (JPG/PNG, max 500KB)
- **Form Validation**: 
  - Email format validation
  - Required field validation
  - File size and type validation
  - Real-time error feedback
- **Responsive Design**: Fully responsive layout for mobile and desktop
- **Modern UI**: Beautiful gradient backgrounds, smooth transitions, and hover effects
- **Ticket Generation**: Dynamically generates a unique conference ticket with user details

## Tech Stack

- **React 19** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS 4** - Utility-first CSS framework
- **PostCSS** - CSS processing
- **ESLint** - Code linting

## Getting Started

## 📸 Screenshots

### Desktop View
![Desktop View](./design/screenshots/desktop-view.png)

### Mobile View
![Mobile View](./design/screenshots/mobile-view.png)

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd TIcket Generator Project
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── assets/          # Images and SVG icons
│   ├── logo.svg
│   ├── upload-icon.svg
│   └── github-icon.svg
├── components/      # React components
│   ├── TicketForm.jsx
│   └── Ticket.jsx
├── App.jsx          # Main application component
├── main.jsx         # Application entry point
└── index.css        # Global styles and Tailwind directives
```

## Component Overview

### TicketForm
Handles user input with:
- Avatar upload (drag-and-drop or click)
- Full name input
- Email address input
- GitHub username input
- Real-time validation and error messages

### Ticket
Displays the generated conference ticket with:
- User avatar
- Full name
- GitHub username
- Conference details (date, location)
- Unique ticket number
- Beautiful gradient design

## Validation Rules

- **Avatar**: JPG or PNG format, maximum 500KB
- **Full Name**: Required field
- **Email**: Valid email format required
- **GitHub Username**: Required field

## Design Features

- Dark theme with purple and orange gradients
- Grid pattern background
- Smooth transitions and hover effects
- Focus states for accessibility
- Error states with clear visual feedback
- Responsive typography

## Browser Support

Modern browsers supporting ES6+ features:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT License - feel free to use this project for learning or personal use.

## Acknowledgments

- Design inspiration from Frontend Mentor
- Icons and assets created for this project
