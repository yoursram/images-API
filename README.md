# Images API

A modern, responsive image search and display application built with **Preact**, **TypeScript**, **Tailwind CSS**, and **Vite**.

## Project Overview

Images API is a web application that allows users to search for and browse images in an elegant, card-based interface. The application demonstrates best practices in frontend development with type-safe code, responsive design, and efficient build tooling.

## Features

- 🔍 **Image Search** - Search for images using the integrated search bar
- 📱 **Responsive Design** - Beautiful, mobile-friendly interface
- 🎨 **Modern UI** - Built with Tailwind CSS for a polished look
- ⚡ **Fast Performance** - Optimized with Vite and Preact
- 🛡️ **Type Safe** - Full TypeScript support

## Tech Stack

- **Framework:** [Preact](https://preactjs.com/) - Lightweight React alternative
- **Language:** [TypeScript](https://www.typescriptlang.org/) - Type-safe JavaScript
- **Styling:** [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- **Build Tool:** [Vite](https://vitejs.dev/) - Next-generation frontend tooling

## Project Structure

```
images-API/
├── src/
│   ├── app.tsx                 # Main application component
│   ├── main.tsx                # Application entry point
│   ├── app.css                 # Application styles
│   ├── index.css               # Global styles
│   ├── components/
│   │   ├── Card.js             # Image card component
│   │   └── Searchbar.js        # Search input component
│   └── assets/                 # Static assets
├── public/                     # Static files
├── package.json                # Project dependencies
├── tsconfig.json               # TypeScript configuration
├── vite.config.ts              # Vite configuration
└── index.html                  # HTML entry point
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:

```bash
git clone https://github.com/yoursram/images-API.git
cd images-API
```

2. Install dependencies:

```bash
npm install
```

### Development

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173` (default Vite port).

### Build

Create a production build:

```bash
npm run build
```

The compiled files will be output to the `dist/` directory.

### Preview

Preview the production build locally:

```bash
npm run preview
```

## Available Scripts

| Script            | Description                                                 |
| ----------------- | ----------------------------------------------------------- |
| `npm run dev`     | Start the development server with hot module replacement    |
| `npm run build`   | Compile TypeScript and build the application for production |
| `npm run preview` | Preview the production build locally                        |

## Key Components

### Searchbar

Search component for filtering and querying images.

### Card

Reusable card component for displaying image results in a grid layout.

## Contributing

Contributions are welcome! Feel free to submit issues and pull requests.

## License

This project is open source and available under the MIT License.

## Author

Created by [yoursram](https://github.com/yoursram)

---

**Happy coding! 🚀**
