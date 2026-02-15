# Simple Project on Node JS

A full-stack project that allows users to create, view, and delete posts with images and captions. Built with React and Node.js.

## 📋 About the Project

This is a full-stack web application featuring a modern social media posting system. Users can upload images with captions, browse through a feed of all posts, and delete their posts. The application uses cloud-based image storage (ImageKit) and MongoDB for data persistence.

### Key Features
- 📸 Upload images with captions
- 📱 View all posts in a responsive feed
- 🗑️ Delete posts
- ☁️ Cloud-based image storage
- 🔄 Real-time data updates

## 🛠️ Tools & Technologies Used

### Frontend
- **React** (v19.2.0) - UI library for building user interfaces
- **Vite** (v7.3.1) - Fast build tool and development server
- **React Router DOM** (v7.13.0) - Client-side routing
- **Axios** (v1.13.5) - HTTP client for API requests
- **ESLint** - Code linting and formatting

### Backend
- **Node.js** - JavaScript runtime environment
- **Express** (v5.2.1) - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** (v9.2.1) - MongoDB object modeling
- **Multer** (v2.0.2) - Middleware for handling file uploads
- **ImageKit** (v7.3.0) - Cloud image storage and CDN
- **CORS** (v2.8.6) - Cross-origin resource sharing
- **dotenv** (v17.3.1) - Environment variable management

## 📁 Project Structure

```
Projects_on_Node/
├── backend/
│   ├── src/
│   │   ├── app.js              # Express app configuration
│   │   ├── database/
│   │   │   └── db.js           # MongoDB connection
│   │   ├── models/
│   │   │   └── post.model.js   # Post schema
│   │   └── services/
│   │       └── storage.service.js  # ImageKit upload service
│   ├── server.js               # Server entry point
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── pages/
    │   │   ├── Feed.jsx        # Posts feed page
    │   │   ├── CreatePost.jsx  # Create post page
    │   │   └── DeletePost.jsx  # Delete post function
    │   ├── App.jsx             # Main app component with routes
    │   └── main.jsx            # App entry point
    ├── index.html
    └── package.json
```

## 🚀 How to Run This Project

### Prerequisites
Before you begin, ensure you have the following installed:
- **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
- **MongoDB** - [Install MongoDB](https://www.mongodb.com/try/download/community) or use [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- **ImageKit Account** - [Sign up here](https://imagekit.io/)

### Step 1: Clone or Download the Project
```bash
cd C:\Users\97798\Desktop\Projects_on_Node
```

### Step 2: Set Up Backend

1. **Navigate to the backend folder:**
   ```bash
   cd backend
   ```

2. **Install backend dependencies:**
   ```bash
   npm install
   ```

3. **Create a `.env` file in the backend directory:**
   ```bash
   # Create .env file
   New-Item .env
   ```

4. **Add the following environment variables to `.env`:**
   ```env
   PORT=5001
   MONGODB_URI=your_mongodb_connection_string
   IMAGEKIT_PUBLIC_KEY=your_imagekit_public_key
   IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
   IMAGEKIT_URL_ENDPOINT=your_imagekit_url_endpoint
   ```

   **Where to get these values:**
   - `MONGODB_URI`: From MongoDB Atlas or your local MongoDB installation
   - ImageKit credentials: From your [ImageKit Dashboard](https://imagekit.io/dashboard)

5. **Start the backend server:**
   ```bash
   node server.js
   ```
   or
     ```bash
   mpx nodemon server.js
   ```

   You should see: `Server is running on port 5001`

### Step 3: Set Up Frontend

1. **Open a new terminal and navigate to the frontend folder:**
   ```bash
   cd C:\Users\97798\Desktop\Projects_on_Node\frontend
   ```

2. **Install frontend dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   - The application will run on `http://localhost:5173` (or the port shown in terminal)
   - Make sure the backend is running on `http://localhost:5001`

### Step 4: Verify Everything is Working

1. Backend should be running on `http://localhost:5001`
2. Frontend should be running on `http://localhost:5173`
3. MongoDB should be connected successfully
4. You should see no errors in either terminal

## 🧭 Routes & Navigation

### Frontend Routes (UI Navigation)

| Route | Component | Description |
|-------|-----------|-------------|
| `/` | Feed | Home page - displays all posts in a feed |
| `/feed` | Feed | Same as home - displays all posts |
| `/create-post` | CreatePost | Form to create a new post with image upload |

### Backend API Endpoints

| Method | Endpoint | Description | Request Body |
|--------|----------|-------------|--------------|
| `GET` | `/posts` | Fetch all posts | None |
| `POST` | `/create-post` | Create a new post | FormData: `image` (file), `caption` (string) |
| `DELETE` | `/posts/:id` | Delete a specific post | None (ID in URL params) |

### Navigation Flow
1. **View Posts**: Open the app at `/` or `/feed` to see all posts
2. **Create Post**: Navigate to `/create-post` to upload an image with a caption
3. **Delete Post**: Click the 🗑️ button on any post in the feed
4. **After Creating**: Automatically redirects to `/feed` after successful post creation

## 📝 Usage Guide

### Creating a Post
1. Navigate to the create post page (`/create-post`)
2. Click "Choose File" to select an image
3. Enter a caption in the text field
4. Click "Submit"
5. You'll be redirected to the feed with your new post

### Viewing Posts
- All posts are displayed on the feed page (`/` or `/feed`)
- Each post shows the image and caption
- Posts are displayed with the most recent first

### Deleting Posts
- Click the 🗑️ (trash) icon on any post
- The post will be removed from your feed immediately

## 🔧 Available Scripts

### Frontend
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Backend
- `node server.js` - Start the server
- `npm test` - Run tests (currently not configured)

## 🌐 Environment Variables

### Backend `.env` file
```env
PORT=5001                           # Server port
MONGODB_URI=                        # MongoDB connection string
IMAGEKIT_PUBLIC_KEY=                # ImageKit public key
IMAGEKIT_PRIVATE_KEY=               # ImageKit private key
IMAGEKIT_URL_ENDPOINT=              # ImageKit URL endpoint
```

## 📦 Dependencies Summary

**Frontend:**
- React, React DOM, React Router
- Axios for API calls
- Vite for development and building

**Backend:**
- Express for server
- Mongoose for MongoDB
- Multer for file uploads
- ImageKit SDK for image storage
- CORS for cross-origin requests

## 🤝 Contributing

Feel free to fork this project and submit pull requests for any improvements.


