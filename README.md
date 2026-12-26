# FITBEGIN – Fitness Website Homepage

## Project Overview
FITBEGIN is a responsive fitness website homepage recreated based on the provided reference design. The project focuses on matching the original layout, visual elements, images, typography, and overall user experience.

## Technologies Used
- Next.js 16
- React.js
- JavaScript
- CSS
- Framer Motion
- Lucide React
- Git and GitHub
- Vercel

## Project Structure
```text
FITBEGIN/
├── public/
│   └── images/
├── scripts/
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.js
│   │   └── page.js
│   └── components/
│       ├── Top.js
│       ├── Middle.js
│       ├── Bottom.js
│       └── ui.js
├── package.json
├── package-lock.json
└── README.md
```

## Installation Instructions

1. Clone the repository:
   ```bash
   git clone https://github.com/afreen-fathima46/FITBEGIN.git
   ```

2. Navigate to the project folder:
   ```bash
   cd FITBEGIN
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

## Run the Development Server

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

## Build Command

```bash
npm run build
```

## Deployment

The project is deployed using Vercel.

- GitHub Repository: https://github.com/afreen-fathima46/FITBEGIN
- Live Website: https://fitbegin-five.vercel.app

To deploy your own copy, import the GitHub repository into Vercel and follow the Next.js deployment setup.

## Dependencies

- next
- react
- react-dom
- framer-motion
- lucide-react

Other development dependencies are listed in `package.json`.

## Assumptions

- The provided reference screenshot is treated as the primary design reference.
- The website is developed as a frontend homepage recreation.
- The supplied image assets are used to reproduce the visual design.

## Known Limitations

- The project focuses on the frontend and does not include a connected backend or database.
- Forms and other interactive elements may require external services or backend integration for real-world functionality.
- Some image assets may be resized or cropped versions of the reference images.
