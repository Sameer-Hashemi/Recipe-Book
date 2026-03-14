# Recipe Book

A modern, **web-based Recipe Book** that fetches recipes from **TheMealDB API**. Browse, search, filter, and view detailed recipes in a clean, minimalist Claude-inspired UI. Fully responsive and portfolio-ready.

---

## Features

### Core Functionality
- Browse recipes in a **grid/list view** with:
  - Title
  - Thumbnail image
  - Category (Dessert, Main Course, etc.)
  - Area / cuisine (Italian, Mexican, etc.)
- **Recipe Details Page**:
  - Full instructions
  - Ingredients with measurements
  - Dish image
  - Optional YouTube video link
- **Search recipes** by name or main ingredient
- **Filter recipes** by category or area/cuisine
- Optional: **Save favorite recipes** using `localStorage`

### Design & UI
- Claude-inspired minimalist design:
  - Light theme with soft pastel accents
  - Rounded cards and subtle shadows
  - Smooth hover effects
  - Readable fonts (Inter or Roboto)
- Fully responsive for **desktop, tablet, and mobile**
- Optional dark mode toggle

### Data Handling
- Uses **TheMealDB API** for all recipe data:
  - Search by name: `https://www.themealdb.com/api/json/v1/1/search.php?s={name}`
  - Search by ingredient: `https://www.themealdb.com/api/json/v1/1/filter.php?i={ingredient}`
  - Filter by category: `https://www.themealdb.com/api/json/v1/1/filter.php?c={category}`
  - Get full details: `https://www.themealdb.com/api/json/v1/1/lookup.php?i={id}`
- Favorites stored locally via `localStorage` (optional)

---

## Tech Stack

- **HTML** – structure and layout
- **CSS** – Claude-style UI, responsive design, hover effects
- **JavaScript / React** – functionality, API fetching, localStorage
- **TheMealDB API** – recipe data
- Optional: Chart libraries for analytics or favorites visualization

---

## Usage

1. Clone the repository:  
```bash
git clone https://github.com/your-username/claude-style-recipe-book.git

Open index.html in your web browser (or run React development server if using React).

Browse, search, and view recipes!
## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`
