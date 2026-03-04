# Lion Gym - Premium Fitness Center

Lion Gym is a fully responsive, modern web application designed for a premium fitness center. Built with React and Vite, the website showcases the gym's services, state-of-the-art facilities, membership plans, and multi-location branch details.

## Features

- **Dynamic Homepage**: Features a cinematic hero section, a seamless stats ticker, and engaging micro-animations for an impactful first impression.
- **Premium Design System**: Implements a sleek dark-themed UI (Black, Gold, and Dark Grays) built purely with custom CSS—no heavy external styling libraries.
- **Responsive Layout**: Fluidly adapts to mobile, tablet, and desktop screens with carefully calibrated breakpoints and an anti-overflow safeguard for native mobile swiping.
- **Service & Facility Showcases**: Interactive grids highlight the gym's programs (Strength, Cardio, Nutrition) and premium equipment.
- **Dynamic Contact Form**: Includes a Formik-powered contact form that directly integrates with WhatsApp to handle new membership inquiries instantly.
- **Multi-Branch Support**: Easily scroll through various branch locations for quick physical access.

## Technology Stack

- **Frontend Framework**: React.js
- **Build Tool**: Vite
- **Styling**: Vanilla CSS (Custom Design System)
- **State Management**: React Hooks (`useState`, `useEffect`)
- **Form Handling**: Formik
- **Icons**: Lucide React

## Getting Started

To run the project locally, ensure you have Node.js installed.

1. **Clone the repository:**

   ```bash
   git clone https://github.com/roshan-vp/Lion-gym-demo.git
   cd Lion-gym-demo
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   _The application will quickly compile and open at `http://localhost:5173/`._

## Deployment

The project is configured out-of-the-box for optimal production builds using Vite.

```bash
npm run build
```

This generates a highly optimized static site inside the `dist` directory, which can be deployed to Vercel, Netlify, or standard web hosting platforms.

---

_© 2026 The Lion GYM. All rights reserved._
