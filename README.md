# P-4-C-2
Here is a ready-to-use `README.md` for your **Asynchronous Data Fetching and Display with JavaScript Promises and Async/Await** project. You can copy and paste this directly into your GitHub repository.

```markdown
# Asynchronous Data Fetching with Promises and Async/Await

A clean, lightweight web application built with **HTML5**, **CSS3**, and **vanilla JavaScript** that demonstrates asynchronous API calls using **Promises** and **`async`/`await`**. It fetches user data from the [JSONPlaceholder API](https://jsonplaceholder.typicode.com/users), displays a loading indicator while the request is in progress, and renders the results into a styled HTML table.

---

## Features

- **Asynchronous API Fetching (`fetchData`)**: Retrieves live user data from `https://jsonplaceholder.typicode.com/users` using the Fetch API with `async`/`await` and Promise chaining (`.then()`, `.catch()`).
- **Loading Indicator (`#loading`)**: Displays `Loading...` while the request is pending and automatically hides it inside a `finally` block once the fetch completes (whether it succeeds or fails).
- **Dynamic Table Rendering (`renderData`)**: Clears existing rows and dynamically populates `#dataBody` with each user's **ID**, **Name**, and **Email**.
- **Error Handling**: Checks `response.ok`, rejects the Promise on failed HTTP responses, logs errors to the console, and alerts the user if fetching fails.
- **Zero-Build Setup**: Pure front-end project with no external libraries or build tools required.

---

## Tech Stack

- **HTML5** – Semantic layout (`<header>`, `<main>`, `<table>`, `<thead>`, `<tbody>`, `<footer>`)
- **CSS3** – Table styling, borders, colors, and loading indicator layout (`styles.css`)
- **JavaScript (ES6+)** – `fetch()`, Promises, `async`/`await`, `try`/`catch`/`finally`, and DOM manipulation (`script.js`)

---

## Project Structure

```text
async-data-fetching/
├── index.html   # Main webpage structure and table markup
├── styles.css   # Page, loading indicator, and table styling
├── script.js    # Async API fetching and DOM rendering logic
└── README.md    # Project documentation

```

---

## How It Works

1. On page load, `fetchData()` is called immediately.
2. The `#loading` indicator is set to `display: block`.
3. `fetch('https://jsonplaceholder.typicode.com/users')` sends a GET request to the API.
4. The response is checked via `response.ok`; if valid, it is parsed with `response.json()` and passed to `renderData(users)`.
5. `renderData()` loops through the array of users and appends a `<tr>` containing `user.id`, `user.name`, and `user.email` to `#dataBody`.
6. The `finally` block hides the `#loading` indicator regardless of success or error.

---

## Getting Started

1. **Clone the repository**
```bash
git clone [https://github.com/](https://github.com/)<your-username>/<your-repo-name>.git
cd <your-repo-name>

```


2. **Ensure consistent filenames**
* Make sure the files are saved in lowercase as `index.html`, `styles.css`, and `script.js` so links resolve properly on case-sensitive systems like GitHub Pages.


3. **Open in browser**
* Double-click `index.html`, or
* Use the **Live Server** extension in VS Code to preview changes live.
* An active internet connection is required to reach `jsonplaceholder.typicode.com`.



---

## Notes on Current Implementation

* **CSS Reset**: In `styles.css`, change the `- {` selector at the top to `* {` so the universal reset applies across all elements.
* **Footer Link Scope**: The `a, footer` rule applies a dark background to all anchor tags. If you add links elsewhere later, scope it to `footer, footer a`.
* **Clean `async`/`await` Pattern**: `script.js` currently mixes `await` with `.then()`/`.catch()`. You can simplify it to pure `async`/`await` using `const response = await fetch(...); const users = await response.json();` inside the `try` block for even better readability.

---

## License

This project is open for educational and personal use.

© 2026 [Tuts Raja](https://www.tutsraja.com/) Async Data Fetching Example

```

*(Remember to replace `<your-username>` and `<your-repo-name>` with your actual GitHub repository details.)*

<FollowUp label="Want me to refactor script.js to use pure async/await and fix the CSS reset?" query="Update my Async Data Fetching HTML, CSS, and JavaScript to use pure async/await without mixing .then(), fix the CSS reset, and scope the footer link styles."/>

```
