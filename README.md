# 📚 Library Manager  
*A mini JavaScript workshop practicing higher-order functions (`map`, `filter`, `reduce`)*

Welcome to **library-manager** — a small practice project inspired by a FreeCodeCamp exercise. This repository demonstrates how to use JavaScript **higher-order functions** to manage and extract insights from a collection of books.  

If you're learning functional programming in JavaScript, this repo is a great place to explore! 🚀

---

## ✨ Features

This project showcases how to:

### 🔍 1. Display Book Information  
Using `map()` to transform book objects into readable strings like:
"Book Title by Author Name"

### 📝 2. Generate Book Summaries  
Extracting short descriptions of each book using `map()`.

### 🎯 3. Filter Books by Author  
Using `filter()` to retrieve all books written by a specific author.

### ➕ 4. Calculate Total Pages  
Using `reduce()` to compute the total number of pages across all books.

---

## 📁 Project Structure

📦 library-manager  
 ┣ 📄 source.js   # Main JavaScript code containing all logic  
 ┣ 📄 README.md   # This README  
 ┣ 📄 .gitignore  

---

## 📜 Code Overview

### 📚 The Library

The project begins by creating a `library` array and populating it with book objects:

const library = [];

```javaScript
library.push({
  title: "Your Next Five Moves: Master the Art of Business Strategy",
  author: "Patrick Bet-David and Greg Dinkin",
  about: "A book on how to plan ahead",
  pages: 320
});
```
// ... additional books added with library.push()

---

## 🧠 Higher-Order Functions in Action

### 🗂️ List all book titles & authors (`map`)
```javaScript
const getBookInformation = (catalog) => {
  return catalog.map(book => `${book.title} by ${book.author}`).join("\n")
};
```
### 📘 Get summaries of all books (`map`)
```javaScript
const getBookSummaries = (catalog) => {
  return catalog.map(book => book.about).join("\n")
};
```

### 👤 Filter books by author (`filter`)
```javaScript
const getBooksByAuthor = (catalog, author) => {
  return catalog.filter(book => book.author === author);
};
```

### 📊 Calculate total number of pages (`reduce`)
```javaScript
const getTotalPages = (catalog) => {
  const pagesArray = catalog.map(book => book.pages);
  return pagesArray.reduce((acc, curr) => acc + curr, 0);
};
```
---

## 🧪 Console Output Examples

When you run `source.js`, you’ll see:

- 📖 List of all books  
- 📝 Summaries of each book  
- 🔎 Filtered lists by author  
- 🧮 Total number of pages  

---

## ▶️ How to Run

1. Clone the repo:
```bash
git clone https://github.com/karianjahi/library-manager.git
```

2. Navigate into the project:

```bash
cd library-manager
```

3. Run the script with Node:

```bash
node source.js
```
---

## 🙌 Purpose of This Repository

This repo is purely for **learning and practicing JavaScript higher-order functions**.  
It demonstrates how simple array methods can manage structured data effectively.

If you're practicing JS fundamentals or preparing for interviews, exercises like these are incredibly valuable! 💡

---

## 💬 Contributions

This is a practice repo, but feel free to fork it or extend it with:

- Sorting functions  
- Search features  
- UI versions  
- Additional books  

---

## ⭐️ If you found this helpful…

Consider starring ⭐ the repo to help others discover similar practice resources!

---
