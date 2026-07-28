# Collector Hub

A responsive full-stack MERN application where collectors can discover collectible items, interact with the community, and manage their personal collections.

The application consists of three main modules:
- **Marketplace**
- **Community Feed**
- **My Collection**

---

## Features

### Marketplace
Users can browse collectible items available for sale.

Features:
- View collectible listings
- Search products by title
- Filter by category
- Filter by condition
- Sort by price and newest
- View product details
- Add items to Owned Collection
- Add items to Wishlist
- Duplicate collection prevention
- Responsive product cards

### Community Feed
Users can explore collectibles shared by other collectors.

Features:
- View community posts
- Search posts
- Filter posts by category
- View post details
- Like posts
- Save posts

### My Collection
Users can manage their personal collections.

Default collections:
- Owned
- Wishlist
- Selling

Features:
- View saved collectibles
- Search collection items
- Filter items
- Sort items
- Remove items
- Move items between collections
- Empty state handling

---

## Tech Stack

### Frontend
- React
- TypeScript
- React Router
- Axios
- Material UI
- Tailwind CSS
- Vite

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose

### Development Tools
- Nodemon
- Concurrently
- oxlint
- Git

---

## Project Structure

```
Collector-hub/
├── client/
│   ├── public/
│   └── src/
│       ├── api/
│       ├── assets/
│       ├── components/
│       │   ├── CollectionActions/
│       │   ├── CollectionCard/
│       │   ├── common/
│       │   ├── CommunityCard/
│       │   └── ProductCard/
│       ├── layouts/
│       ├── pages/
│       │   ├── Collection/
│       │   ├── Community/
│       │   ├── Home/
│       │   ├── Marketplace/
│       │   ├── NotFound/
│       │   ├── PostDetails/
│       │   └── ProductDetails/
│       ├── router/
│       ├── services/
│       ├── types/
│       │   ├── collection.ts
│       │   ├── post.ts
│       │   └── product.ts
│       ├── App.tsx
│       ├── App.css
│       ├── main.tsx
│       └── index.css
├── server/
│   ├── config/
│   ├── controllers/
│   │   ├── collectionController.js
│   │   ├── postController.js
│   │   └── productController.js
│   ├── middleware/
│   ├── models/
│   │   ├── Collection.js
│   │   ├── Post.js
│   │   └── Product.js
│   ├── routes/
│   │   ├── collectionRoutes.js
│   │   ├── postRoutes.js
│   │   └── productRoutes.js
│   ├── seed/
│   ├── utils/
│   ├── seedDatabase.js
│   └── server.js
├── .gitignore
├── package.json
└── package-lock.json
```

---

## Setup Instructions

### Prerequisites
- Node.js (v18 or higher recommended)
- npm
- MongoDB (local instance or a MongoDB Atlas connection string)

### 1. Clone the repository
```bash
git clone <repository-url>
cd Collector-hub
```

### 2. Install dependencies

Install root/server dependencies:
```bash
npm install
```

Install client dependencies:
```bash
npm install --prefix client
```

### 3. Configure environment variables
Create a `.env` file inside the `server/` directory with the following variables:
```
PORT=5000
MONGO_URI=<your-mongodb-connection-string>
```

### 4. Seed the database (optional)
To populate the database with sample data:
```bash
npm run seed
```

### 5. Run the application
To run both the client and server concurrently:
```bash
npm run dev
```

This will start:
- The Express server (via Nodemon)
- The Vite dev server for the React client

Alternatively, each can be run independently:
```bash
npm run server   # starts backend only
npm run client   # starts frontend only
```

### Available Scripts
| Script | Description |
|---|---|
| `npm run dev` | Runs client and server concurrently |
| `npm run server` | Runs the backend server with Nodemon |
| `npm run client` | Runs the frontend Vite dev server |
| `npm run seed` | Seeds the MongoDB database with sample data |

---

## Assumptions Made
- A running MongoDB instance (local or cloud) is available and its connection string is provided via the `MONGO_URI` environment variable.
- The application does not implement user authentication; all collection and interaction data (likes, saves, owned/wishlist items) is treated as belonging to a single default user/session.
- "Duplicate collection prevention" assumes an item can only exist once within the same collection type (e.g., cannot be added to "Owned" twice), but the same item can exist across different collections (e.g., both "Owned" and "Wishlist").
- Product and post data is expected to be seeded via the provided `seedDatabase.js` script before first use, since there is no admin interface for creating listings.
- The app is designed primarily as a desktop/tablet/mobile responsive web app, not a native application.

---

## Libraries Used

### Frontend
- **react** / **react-dom** – Core UI library
- **react-router-dom** – Client-side routing
- **axios** – HTTP client for API requests
- **@mui/material**, **@mui/icons-material**, **@emotion/react**, **@emotion/styled** – Material UI component library and styling engine
- **tailwindcss**, **@tailwindcss/vite** – Utility-first CSS styling
- **typescript** – Static typing
- **vite**, **@vitejs/plugin-react** – Build tool and dev server
- **oxlint** – Linting

### Backend
- **express** – Web server framework
- **mongoose** – MongoDB object modeling
- **cors** – Cross-origin resource sharing
- **dotenv** – Environment variable management
- **nodemon** – Auto-restarting dev server
- **concurrently** – Run client and server together

---

## Additional Features Implemented
- Empty state handling across collection views for a better UX when no items are present.
- Sorting and multi-criteria filtering (category, condition, price, recency) on the Marketplace.
- Cross-collection item movement (e.g., moving an item from Wishlist to Owned) without duplicating entries.
- Fully responsive layouts for marketplace, community, and collection cards across screen sizes.
- Tabbed navigation within My Collection (Owned / Wishlist / Selling) for quick switching between collection types.

---

## License
ISC
