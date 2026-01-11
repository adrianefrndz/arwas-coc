# Arwas Church of Christ Website

A simple and official website for **Arwas Church of Christ (COC)**. This project serves as the church’s online presence, providing basic information, announcements, location, and contact details. It is lightweight, responsive, and deployed using Firebase Hosting.

---

## Live Website

- **URL:** [https://arwas-coc.web.app](https://arwas-coc.web.app)

---

## What This Website Includes

- Church information (About, Officers, Ministries)
- Announcements and updates
- Events and activities
- Google Maps location / directions
- Contact / subscription section
- Responsive design (mobile & desktop)

---

## Technologies Used

- **React** (with TypeScript)
- **Vite** (build tool)
- **Firebase Hosting** (live deployment)
- **CSS / Tailwind CSS** (styling)

---

## Basic Project Structure

```
arwas-coc/
├── public/          # Static files
├── src/             # React source code
├── .env             # Environment variables
├── firebase.json    # Firebase hosting config
├── vite.config.ts   # Vite configuration
└── package.json     # Dependencies & scripts
```

---

## How I Ran the Project Locally

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Open in browser:

```
http://localhost:5173
```

---

## How I Connected This to Firebase (Live Server)

These are the **exact steps** used to deploy the site to Firebase Hosting:

### 1️. Install Firebase CLI

```bash
npm install -g firebase-tools
```

### 2️. Login to Firebase

```bash
firebase login
```

### 3️. Initialize Firebase in the Project

```bash
firebase init
```

Selected options:

- Hosting: Yes
- Use existing Firebase project
- Public directory: `dist`
- Configure as a single-page app (SPA): Yes
- Automatic builds & deploys: No

---

### 4️. Build the Project

```bash
npm run build
```

This creates the `dist/` folder used by Firebase Hosting.

---

### 5️. Deploy to Firebase

```bash
firebase deploy
```

After deployment, Firebase provides the live URL:

```
https://arwas-coc.web.app
```

---

## Google Maps

The website includes a "Get Directions" feature that opens Google Maps in a new tab to help visitors locate the church easily.

---

## Purpose of This Project

- Provide an official online presence for Arwas Church of Christ
- Share accurate and updated church information
- Help visitors locate and connect with the church

---

## Author

**Adriane Fernandez**
Web Developer

---
