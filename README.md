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

