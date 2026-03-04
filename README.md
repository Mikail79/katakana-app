# Katakana Master

A simple, modern web-based application to help you memorize Japanese Katakana characters. Built with Next.js, React, and Tailwind CSS.

## Features

- **Random Katakana Flashcards:** Tests your knowledge with random characters.
- **Instant Feedback:** Get immediate visual feedback on correct or incorrect answers.
- **Score Tracking:** Keeps track of your accuracy and total attempts.
- **Modern UI:** Designed with Tailwind CSS for a sleek, responsive, and dark-mode friendly look.

## Technologies Used

- [Next.js](https://nextjs.org/) (App Router)
- [React](https://reactjs.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [TypeScript](https://www.typescriptlang.org/)

## How to Deploy to Vercel

Since this project is built with Next.js, deploying it to Vercel is extremely simple and fast. Follow these steps to deploy it so others can access it via a web browser:

1. **Push your code to a Git repository:**
   Make sure this project is pushed to a repository on GitHub, GitLab, or Bitbucket.

2. **Sign up or Log in to Vercel:**
   Go to [Vercel](https://vercel.com/) and create an account or log in.

3. **Import the Project:**
   - On your Vercel dashboard, click **"Add New..."** and select **"Project"**.
   - Connect your GitHub/GitLab/Bitbucket account if you haven't already.
   - Find the repository containing this project and click **"Import"**.

4. **Configure Project:**
   - **Framework Preset:** Vercel will automatically detect **Next.js**. Leave it as is.
   - **Root Directory:** If your `package.json` is in the root of the repository, leave this as `./`.
   - **Build and Output Settings:** Leave the default settings (`npm run build`).

5. **Deploy:**
   - Click the **"Deploy"** button.
   - Vercel will build and deploy your application. Once finished, you will get a live URL (e.g., `https://your-project-name.vercel.app`) that you can share with others!

## Local Development

To run this project locally:

1. Clone the repository.
2. Install dependencies:
   `npm install`
3. Run the development server:
   `npm run dev &`
4. Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.
