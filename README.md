# Yash Jethwani — Portfolio Starter

A responsive React + Vite portfolio starter inspired by the uploaded 3D developer portfolio reference.

## Requirements
- Node.js (LTS recommended)
- npm

## Run locally
1. Extract the ZIP.
2. Open the extracted folder in VS Code.
3. Open the terminal in this folder.
4. Install packages:

   ```bash
   npm install
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open the local URL printed in the terminal (usually http://localhost:5173).

## Add your personal details
Edit `src/data.js`. Replace or remove details as needed. Do not add skills, experience, certificates, achievements or project claims that are not accurate.

## Add images and resume
- Put your profile photo in `public/images/` and set `profile.photo` in `src/data.js`, for example `/images/profile.png`.
- Put project screenshots in `public/images/` and use their paths in the `projects` array.
- Put your resume PDF in `public/` and set `profile.resume` to its path. Add a resume button when the resume is supplied.

## Add projects
Uncomment/add project objects in `src/data.js`. Each project can include:
`name`, `description`, `stack`, `image`, `live`, `github`, and `type`.

The Projects section stays hidden while there are no named projects, so the site does not show fake content or empty cards.

## Build for deployment
```bash
npm run build
npm run preview
```
The production output is created in `dist/`.

## Deploy
- **Netlify:** Import the GitHub repository. Build command: `npm run build`. Publish directory: `dist`.
- **Vercel:** Import the repository. Framework preset: Vite. Build command: `npm run build`. Output directory: `dist`.

## Notes
- The contact CTA becomes a working `mailto:` link after you add your email in `src/data.js`.
- Social icons appear only after their URLs are added.
- This is the first development scaffold. Final copy, verified project details, profile photo, resume and any additional sections will be updated after you upload your materials.
