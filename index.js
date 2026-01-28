const library = require("./library");

// creating books
let book1 = library.createBook(1, "JavaScript Basics", "Sagar", 300);
let book2 = library.createBook(2, "Node.js Guide", "Raj", 450);
let book3 = library.createBook(3, "Web Development", "Arjun", 500);

// creating member
let member1 = library.createMember(101, "Sweta", "Gold");

// member borrows multiple books
let borrowRecord = library.borrowBooks(member1, [book1, book2, book3]);

// display borrowing summary
library.displayBorrowSummary(borrowRecord);
