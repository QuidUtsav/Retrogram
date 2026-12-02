# Retrogram

A retro, early-era Instagram clone built as a web bootcamp project. It has a REST API for accounts, posts and likes, and a plain HTML/CSS/JavaScript frontend served by the same Express server. It is built to run locally and is not set up for deployment.

## Tech stack

- **Backend:** Node.js, Express 5 (ES modules)
- **Database:** MongoDB Atlas with Mongoose
- **Auth:** JSON Web Tokens (`jsonwebtoken`) with password hashing (`bcrypt`)
- **Frontend:** vanilla HTML, CSS and JavaScript in `public/`, using `fetch`

## Features

- Register and log in with email and password
- JWT-protected routes (`Authorization: Bearer <token>`)
- Public feed of all posts, newest first
- Create a post with an image path and a caption
- Like and unlike posts
- View your own posts

Not implemented: comments, image uploads (posts store an image path as text), profiles for other users.

## Project structure

```
├── public/                 # frontend, served statically
│   ├── index.html          # login / register
│   ├── feed.html           # feed + new post form
│   ├── profile.html        # your posts
│   └── style.css
├── src/
│   ├── config/             # database and env config
│   ├── controller/         # user and post logic
│   ├── middleware/         # auth (JWT) middleware
│   ├── models/             # Mongoose schemas
│   ├── postImage/          # sample post images, served at /postImage
│   └── routes/             # user and post routers
├── main.js                 # app entry point
└── package.json
```

## Getting started

### Prerequisites

- Node.js 18 or newer
- A MongoDB Atlas cluster and its connection string

### Install

```bash
npm install
```

### Environment variables

Create a `.env` file in the project root. The names below are placeholders; use the exact names read in `src/config/env.config.js`.

```
PORT=3000
JWT_SECRET_KEY=your-long-random-secret
MONGO_URI=your-atlas-connection-string
```

Never commit `.env`. It is listed in `.gitignore`.

### Run

```bash
npm run dev
```

Open `http://localhost:3000` (or whichever port you set). Run the command from the project root so the static folders resolve correctly.

## API

Base URL: `http://localhost:<PORT>`

| Method | Route | Auth | Description |
| --- | --- | --- | --- |
| POST | `/user/register` | No | Create an account (`email`, `username`, `password`) |
| POST | `/user/login` | No | Log in (`email`, `password`), returns `access_token` |
| GET | `/user/me` | Yes | Current user (`_id`, `email`, `username`) |
| GET | `/post/feed` | No | All posts, newest first |
| GET | `/post/myPost` | Yes | Posts created by the current user |
| POST | `/post` | Yes | Create a post (`image`, `caption`) |
| POST | `/post/:postId/like` | Yes | Like a post, returns `likesCount` |
| DELETE | `/post/:postId/like` | Yes | Unlike a post, returns `likesCount` |

Protected routes expect the header `Authorization: Bearer <access_token>`.

## Data models

- **User:** `email`, `username`, `password` (hashed), timestamps
- **Post:** `caption`, `image` (path string), `userId` (ref to user), `likes` (array of user ids), timestamps

## Status

Backend working. Frontend in progress: pages are laid out, and the JavaScript (`auth.js`, `feed.js`, `profile.js`) is being written.

## License

For learning purposes.