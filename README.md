<<<<<<< HEAD
# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
=======
# 📌 React GitHub API Assignment

## 📖 Project Overview

Ye project ek **simple React application** hai jo class assignment ke liye banaya gaya hai. Iska maksad hai:

* **React Hooks** ka use dikhana
* **API call** karna
* **useEffect** ka istemal karke side effects handle karna
* **Real-world API (GitHub API)** se data fetch karna

Ye application mera **GitHub public profile** ka data fetch karke screen pe display karta hai.

---

## 🛠 Technologies Used

* **React JS** - JavaScript library for building UI
* **JavaScript (ES6)** - Modern JavaScript features
* **GitHub Public API** - Public API to get user profile data
* **React Hooks** (`useState`, `useEffect`) - For state and side effects

---

## 🌐 API Used

**GitHub User API**

```
https://api.github.com/users/khawaja-affan
```

* Ye public API hai jo GitHub user ka data provide karta hai
* Isme koi API key ki zarurat nahi hai

---

## ⚙️ How the Project Works (Step by Step)

### 1️⃣ useState Hook

```js
const [user, setUser] = useState(null);
```

* **`user`**: Variable jisme GitHub ka data store hota hai
* **`setUser`**: Function jo `user` ko update karta hai
* **`null`**: Shuru mein data nahi hai, isliye null

> useState ka matlab hai ke hum React component ke andar dynamic data store kar rahe hain jo UI ko automatically update karega.

---

### 2️⃣ useEffect Hook

```js
useEffect(() => {
  fetch("https://api.github.com/users/khawaja-affan")
    .then(response => response.json())
    .then(data => setUser(data));
}, []);
```

* **useEffect**: Side effects handle karta hai jaise API call
* Ye **component mount hone par sirf ek baar** run hota hai
* Empty array `[]` ka matlab hai ke dependency nahi hai, sirf initial load pe run hoga

> useEffect ka matlab hai ke component load hone ke baad hum kuch extra kaam kar rahe hain (API se data lana)

---

### 3️⃣ Fetch API

```js
fetch("https://api.github.com/users/khawaja-affan")
```

* **fetch()**: Built-in JS function jo server se data request karta hai
* `.then(response => response.json())`: Response ko JS object me convert karta hai

> Ye code server se JSON format me data fetch kar ke React ke state me save karta hai.

---

### 4️⃣ Conditional Rendering

```js
{user && (
  <div>
    <p>{user.name}</p>
  </div>
)}
```

* Data sirf **tabhi show hoga** jab `user` me data ho
* Error nahi aayega agar API response abhi load ho raha hai

> Ye logical check hai: agar user data available hai tabhi UI pe display karo.

---

## 📊 Data Displayed

* **Profile Picture** (`avatar_url`)
* **Name** (`name`)
* **Username** (`login`)
* **Public Repositories** (`public_repos`)
* **Followers** (`followers`)

> Ye saara data **dynamic** hai, jo API se live fetch hota hai.

---

## 🎯 Purpose of Assignment

* React me **API call** seekhna
* **useEffect** ka use samajhna
* Real-world API integration practice karna
* React fundamentals me confidence build karna

---

## ✅ Full React Code Example

```jsx
import React, { useEffect, useState } from "react";

function App() {
  // useState hook: user data store karne ke liye
  const [user, setUser] = useState(null);

  // useEffect hook: API call sirf ek baar component load hone pe
  useEffect(() => {
    fetch("https://api.github.com/users/khawaja-affan") // <--- apna GitHub username
      .then(response => response.json()) // response ko JSON me convert
      .then(data => setUser(data)) // data ko state me save
      .catch(error => console.log(error));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>GitHub User Profile</h2>

      {/* Conditional Rendering: user data available hone par display */}
      {user && (
        <div>
          <img src={user.avatar_url} width="120" alt="profile" />
          <p><b>Name:</b> {user.name}</p>
          <p><b>Username:</b> {user.login}</p>
          <p><b>Repos:</b> {user.public_repos}</p>
          <p><b>Followers:</b> {user.followers}</p>
        </div>
      )}
    </div>
  );
}

export default App;
```

---

## 👨‍💻 Author

**Affan Khurram**

---

>>>>>>> c8604ba4597768b774b3ca1561f229e30a24ca8e
