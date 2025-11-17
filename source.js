/*
A library manager: A small workshop courtesy of freecodecamp meant to practice how to work with higher order functions like `map`, `filter` and `reduce`
*/

const  library = [];

library.push({
    title: "Your Next Five Moves: Master the Art of Business Strategy",
    author: "Patrick Bet-David and Greg Dinkin",
    about: "A book on how to plan ahead",
    pages: 320
});


library.push({
    title:	"Atomic Habits",
    author:	"James Clear",
    about:	"A practical book about discarding bad habits and building good ones",
    pages:	320
},
{
    title: 'Choose Your Enemies Wisely: Business Planning for the Audacious Few',
    author: 'Patrick Bet-David',
    about:
      "A book that emphasizes the importance of identifying and understanding one's adversaries to succeed in the business world",
    pages: 304,
  },
  {
    title: 'The Embedded Entrepreneur',
    author: 'Arvid Kahl',
    about: 'A book focusing on how to build an audience-driven business',
    pages: 308,
  },
  {
    title: 'How to Be a Coffee Bean: 111 Life-Changing Ways to Create Positive Change',
    author: 'Jon Gordon',
    about: 'A book about effective ways to lead a coffee bean lifestyle',
    pages: 256,
  },
  {
    title: 'The Creative Mindset: Mastering the Six Skills That Empower Innovation',
    author: 'Jeff DeGraff and Staney DeGraff',
    about: 'A book on how to develop creativity and  innovation skills',
    pages: 168,
  },
  {
    title: 'Rich Dad Poor Dad',
    author: 'Robert Kiyosaki and Sharon Lechter',
    about: 'A book about financial literacy, financial independence, and building wealth. ',
    pages: 336,
  },
  {
    title: 'Zero to Sold',
    author: 'Arvid Kahl',
    about: 'A book on how to bootstrap a business',
    pages: 500,
  },
)

// How to display the book information in the console using `map()`

console.log("Books in the Library:\n");

const getBookInformation = (catalog) => {
    return catalog.map(book => `${book.title} by ${book.author}`).join("\n")
};

console.log(getBookInformation(library))

// Get book summaries
console.log("\nList of book summaries:\n");

const getBookSummaries = (catalog) => {
    return catalog.map(book => book.about).join("\n")
};

console.log(getBookSummaries(library));

// Display books by author using the filter() higher order function
console.log("\nList of books by Arvid Kahl:\n");

const getBooksByAuthor = (catalog, author) => {
    return catalog.filter(book => book.author === author)
}

console.log(getBooksByAuthor(library, "Arvid Kahl"));


console.log("\nList of books by James Clear:\n");
console.log(getBooksByAuthor(library, "James Clear"));


// Get total number of pages for all the books using the 'reduce()` function
console.log("\nTotal number of pages for all library books:\n");
const getTotalPages = (catalog) => {
    const pagesArray = catalog.map(book => book.pages);
    return pagesArray.reduce((acc, curr) => acc + curr, 0);
};

console.log(getTotalPages(library));