# Changelog — Blogverse redesign & fixes

Summary of every file changed or added across the audit, update/delete UI work, and the frontend-design / web-design-guidelines rebuilds.

## Added

| File | What it is |
|---|---|
| `frontend/src/EditPost.jsx` | New page at `/posts/:id/edit` — edit form wired to `PUT /api/posts/:id`. |
| `frontend/src/Modal.jsx` | Reusable accessible modal (Esc/backdrop close, `overscroll-contain`) — replaces all `alert()`/`confirm()`. |
| `frontend/src/authContext.js` | Context object extracted from `AuthContext.jsx` so the provider file only exports a component. |
| `frontend/src/useAuth.js` | `useAuth` hook extracted into its own file (fixes react-refresh/ESLint error). |

## Backend

| File | What changed |
|---|---|
| `backend/routes/postRoutes.js` | `PUT /api/posts/:id` and `DELETE /api/posts/:id` now sit behind the `authenticate` middleware (previously unauthenticated). |
| `backend/controllers/postController.js` | `updatePost`/`deletePost` now verify ownership (`post.authorId === req.user.userId`, else `403`); delete also pulls the post from `User.posts` and every user's `savedPosts`. |
| `backend/controllers/authController.js` | Login/signup/profile responses now include `role`, `posts`, `savedPosts` alongside `_id` (role badge and My Posts filtering relied on these). |

## Frontend

| File | What changed |
|---|---|
| `frontend/src/App.jsx` | Added route `/posts/:id/edit` (protected) rendering `EditPost`. |
| `frontend/src/AuthContext.jsx` | Now only exports `AuthProvider`; context/hook moved to `authContext.js`/`useAuth.js` — lint is clean. |
| `frontend/src/ProtectedRoutes.jsx`, `Home.jsx`, `Login.jsx`, `MyPosts.jsx`, `NavBar.jsx`, `PostDetails.jsx`, `Profile.jsx`, `SignUp.jsx` | Import `useAuth` from the new `useAuth.js`. |
| `frontend/src/core/post.js` | `updatePost`/`deletePost`/`createPost` catches now return `err.response.data` so API error messages surface in the UI. |
| `frontend/src/Home.jsx` | Save button wired to `POST/DELETE /api/users/saved-posts/:postId`; sign-in prompt is a modal; full redesign into an editorial front page (date-line masthead, lead story with 16:9 image, thumbnail index list, footer). |
| `frontend/src/MyPosts.jsx` | New "My Posts" UX: filters by `authorId` (was author name), list layout, per-post **Edit** and **Delete** (confirm modal, modal replaces `confirm()`). |
| `frontend/src/PostDetails.jsx` | Owner-only **Edit**/**Delete** actions, delete via modal + error modal, drop-cap article layout, image dimensions + lazy loading. |
| `frontend/src/Profile.jsx` | Fixed profile update URL (`PUT /api/users/profile` — was calling a non-existent `/api/users/:id`); redesigned as a clean narrow form page. |
| `frontend/src/WritePost.jsx` | Full-screen redesign; bottom-rule fields, image preview, publishing state; no functionality change. |
| `frontend/src/EditPost.jsx` (new file) | See above. |
| `frontend/src/Login.jsx` | Split-panel removed; centered serif form; `type="email"`, `autoComplete`, password visibility toggle, inline errors, `aria-live`. |
| `frontend/src/SignUp.jsx` | Same treatment as Login; fixed **inverted password-visibility toggle** (it masked text while "visible"). |
| `frontend/src/NavBar.jsx` | Rebuilt: sticky, skip-to-content link, plain text links, avatar with initial, Log out. |
| `frontend/src/index.css` | New design tokens (Fraunces + Spectral via `@theme`), one quiet `rise` entrance, `u-link` underline hover, hairline borders, focus-visible rings, tap-highlight/touch-action, `prefers-reduced-motion` support. |
| `frontend/index.html` | Real title, `theme-color`, Google Fonts preconnect, `lang="en"`. |

## Routes now covered by UI

- `GET /api/posts` — Home + My Posts (filtered by `authorId`)
- `GET /api/posts/:id` — Post details (deep-linkable)
- `POST /api/posts` — WritePost
- `PUT /api/posts/:id` — EditPost
- `DELETE /api/posts/:id` — MyPosts + PostDetails (confirm modal)
- `PUT /api/users/profile` — Profile
- `POST/DELETE /api/users/saved-posts/:postId` — Home save button
