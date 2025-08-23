# Iftekhar Ovi - Personal Portfolio (Vercel Edition)

This is the source code for the personal portfolio website of Iftekhar Ovi, an Architect of Digital Experiences. The site is a modern, single-page application built with React and deployed on Vercel.

## Tech Stack

-   **Frontend:** React, TypeScript, Tailwind CSS
-   **Backend:** Vercel Serverless Functions (Node.js)
-   **AI:** Google Gemini
-   **Hosting:** Vercel
-   **Build Tool:** esbuild

## Features

-   **Futuristic UI/UX:** A unique, dark/light mode compatible interface with custom animations and a glowing, futuristic aesthetic.
-   **Interactive Skills Orb:** An engaging hero section element that showcases skills in a dynamic way.
-   **AI Assistant:** A built-in chatbot powered by the Google Gemini API to answer visitor questions.
-   **Responsive Design:** Fully responsive layout for an optimal experience on all devices.
-   **Automated Deployments:** Continuous deployment pipeline through Vercel and GitHub.

---

## Project Structure

This project is configured for Vercel deployment. Here's a quick overview of the key directories:

-   `src/`: Contains all the React source code (components, contexts, etc.). This is the single source of truth for the frontend application.
-   `public/`: Contains the main `index.html` file and will be the output directory for the compiled JavaScript bundle. Vercel serves the site from here.
-   `api/`: Contains the Vercel Serverless Function that powers the AI chatbot.
-   `package.json`: Defines the project's scripts and dependencies. The `build` script compiles the code from `src` into `public`.

**Note:** You may see other files and directories in the repository related to other hosting platforms (e.g., `server.js`, `functions/`, `firebase.json`). For the Vercel deployment, these files are not used and can be disregarded.

---

## Deployment Guide: GitHub + Vercel

Follow these steps to push your code to a new GitHub repository and deploy it live on Vercel.

### Prerequisites

-   Node.js (v18.0.0 or higher)
-   npm
-   Git
-   A GitHub account
-   A Vercel account (you can sign up with GitHub)
-   A Google Gemini API Key from [Google AI Studio](https://aistudio.google.com/app/apikey)

---

### Step 1: Push Code to a New GitHub Repository

First, you need to get your project onto GitHub.

1.  **Create a New Repository on GitHub:**
    Go to [github.com/new](https://github.com/new) and create a **new, empty repository**. Do not initialize it with a `README`, `.gitignore`, or license file.

2.  **Initialize Git and Push Your Code:**
    In your project's terminal, run the following commands in order. This will create a local Git repository and push your code to the remote repository on GitHub.

    *Replace `<YOUR_GITHUB_REPO_URL>` with the URL of the repository you just created.*

    ```bash
    # 1. Initialize a new local Git repository
    git init -b main

    # 2. Add all files to the staging area
    git add .

    # 3. Create your first commit
    git commit -m "Initial commit for Vercel deployment"

    # 4. Link your local repository to the one on GitHub
    git remote add origin <YOUR_GITHUB_REPO_URL>

    # 5. Push your code to GitHub
    git push -u origin main
    ```

---

### Step 2: Deploy to Vercel

1.  **Sign up & Import Project:**
    -   Go to [vercel.com](https://vercel.com) and sign up with your GitHub account.
    -   From your Vercel dashboard, click **"Add New... -> Project"**.
    -   Find and select the GitHub repository you just created.

2.  **Configure Project:**
    -   Vercel will automatically detect that this is a React project and suggest the correct build command (`npm run build`) and output directory (`public`). You do not need to change these settings.

3.  **Add Environment Variable (Crucial for AI Chatbot):**
    -   Before deploying, expand the **"Environment Variables"** section.
    -   Add a new variable with the **Name** `GEMINI_KEY`.
    -   For the **Value**, paste in your Google Gemini API key.
    -   Click **"Add"**.

4.  **Deploy:**
    -   Click the **"Deploy"** button.

Vercel will now build your project, deploy it to their global network, and provide you with a live URL.

From now on, every time you `git push` a new commit to your `main` branch on GitHub, Vercel will automatically build and deploy the changes to your live site.

---

### Local Development

To run the full-stack application (including the AI chatbot) on your local machine:

1.  **Install dependencies:**
    ```bash
    npm install
    ```
2.  **Create a local environment file:**
    Create a file named `.env` in the root of your project and add your API key:
    ```
    GEMINI_KEY=your_gemini_api_key_here
    ```
3.  **Start the development server:**
    The `start` command in `package.json` uses the Vercel CLI to accurately simulate the production environment.
    ```bash
    npm run start
    ```
4.  Open your browser to the URL provided by the Vercel CLI (usually http://localhost:3000).