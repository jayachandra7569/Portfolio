# P. Jayachandra Reddy | Developer Portfolio

**[Live Demo](https://portfolio-seven-nu-mv2ph3ux2x.vercel.app/)** · **[GitHub](https://github.com/jayachandra7569)** · **[LinkedIn](https://linkedin.com/in/jaya-chandra-1596892b0)**

A fast, responsive personal portfolio for a React.js and frontend developer. It presents my skills, projects, education and contact details in one clean page.

**Live site:** https://portfolio-seven-nu-mv2ph3ux2x.vercel.app/

---

## Features

- **Responsive design** that works on mobile, tablet and desktop
- **Light and dark theme** that follows the system setting and remembers the visitor's choice
- **Sections:** Hero, About, Skills, Projects, Education and Contact
- **Project showcase** with live demo and source code links
- **Copy-to-clipboard** buttons for email, phone, LinkedIn and GitHub
- **Downloadable resume** (PDF)
- **Active section highlighting** in the navigation while scrolling
- **Accessible:** keyboard focus states, semantic HTML, ARIA labels and reduced-motion support
- **Content in one file:** edit `src/data.js` to update the site without touching the components

## Projects Featured

| Project | Description | Links |
|---|---|---|
| **AgriSmart** | Smart Agriculture Monitoring and Farmer Support Platform with weather, crop information, market prices and farmer profiles | [Live](https://agrismart-alpha-ten.vercel.app/) · [Code](https://github.com/jayachandra7569/AgriSmart) |
| **Shop Kart** | Modern e-commerce app with search, filters, wish list, cart, checkout, order tracking and an admin dashboard | [Live](https://shopkart-three-self.vercel.app/) |

## Tech Stack

| Category | Tools |
|---|---|
| Framework | React 18 |
| Build tool | Vite |
| Styling | Custom CSS with CSS variables (theming) |
| Icons | Lucide React |
| Fonts | Bricolage Grotesque, IBM Plex Sans, IBM Plex Mono |
| Deployment | Vercel (continuous deployment from GitHub) |

## Project Structure

```
portfolio/
├── public/
│   ├── favicon.svg
│   └── Jayachandra-Reddy-Resume.pdf
├── src/
│   ├── App.jsx        # Page sections and components
│   ├── data.js        # All content: profile, skills, projects, education
│   ├── main.jsx       # App entry point
│   └── styles.css     # Design tokens, layout and themes
├── index.html
├── vite.config.js
├── vercel.json
└── package.json
```

## Getting Started

**Prerequisites:** [Node.js](https://nodejs.org/) 18 or newer.

```bash
# 1. Clone the repository
git clone https://github.com/jayachandra7569/portfolio.git
cd portfolio

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open the local URL shown in the terminal (usually `http://localhost:5173`).

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server with hot reload |
| `npm run build` | Create an optimized production build in `dist/` |
| `npm run preview` | Preview the production build locally |

## Customization

All text content lives in [`src/data.js`](./src/data.js):

- `profile`: name, role, summary, email, phone and social links
- `skills`: skill groups and items
- `projects`: project details, tech stack, live and code links
- `education`: academic history

Colors and fonts are CSS variables at the top of [`src/styles.css`](./src/styles.css).

To replace the resume, overwrite `public/Jayachandra-Reddy-Resume.pdf` and keep the same file name.

## Deployment

This site is deployed on **Vercel** and redeploys automatically on every push to `main`.

1. Push the repository to GitHub.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Keep the detected settings (Framework: Vite, Build: `npm run build`, Output: `dist`).
4. Click **Deploy**.

## Contact

**P. Jayachandra Reddy**: React.js Developer | Frontend Developer

- Email: [pandikuntajayachandra@gmail.com](mailto:pandikuntajayachandra@gmail.com)
- LinkedIn: [linkedin.com/in/jaya-chandra-1596892b0](https://linkedin.com/in/jaya-chandra-1596892b0)
- GitHub: [@jayachandra7569](https://github.com/jayachandra7569)

---

If you like this project, consider giving it a star on GitHub.
