# Movie App

A simple movie browsing app built with React. I built this project to get hands-on experience with React and understand how components, state management and API integration work.

## What it does

- Displays popular movies on the home page.
- Lets users add movies to their favorites using a heart button.
- Has a separate Favorites page to view saved movies.
- Allows users to remove movies from favorites.
- Saves favorites in Local Storage, so they remain after refreshing the page.

## Built With

- React.js
- JavaScript
- HTML & CSS
- React Router DOM
- React Context API
- Vite

## Project Structure

```text
src/
├── assets/
├── components/
│   ├── MovieCard.jsx
│   └── NavBar.jsx
├── contexts/
│   └── MovieContext.jsx
├── css/
├── pages/
│   ├── Favorites.jsx
│   └── Home.jsx
├── services/
│   └── api.js
├── App.jsx
└── main.jsx
```

## Running Locally

Clone the repository:

```bash
git clone https://github.com/darshann25rds-beep/move-app-react-.git
```

Navigate to the project:

```bash
cd move-app-react-/frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

## What I Learned

- Creating and using reusable React components.
- Passing data through props.
- Managing state with useState.
- Sharing data using Context API.
- Using useEffect and Local Storage.
- Navigating between pages using React Router.
- Fetching movie data through an API.

## Note

The CSS styling was taken from online resources. The React components, application logic, functionality, state management and overall implementation were done by me.

## Developer

**Darshan Krishna BS**

B.Tech CSE – VIT Vellore

[GitHub](https://github.com/darshann25rds-beep) | [LinkedIn](https://www.linkedin.com/in/darshann25/)
