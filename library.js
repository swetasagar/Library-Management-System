// function to create a book
function createBook(bookId, title, author, price) {
    return {
        bookId: bookId,
        title: title,
        author: author,
        price: price
    };
}

// function to create a member
function createMember(memberId, name, membershipType) {
    return {
        memberId: memberId,
        name: name,
        membershipType: membershipType
    };
}

// function for borrowing books
function borrowBooks(member, books) {
    return {
        member: member,
        books: books
    };
}

// function to calculate total price of books
function calculateTotalBookPrice(books) {
    let total = 0;

    for (let i = 0; i < books.length; i++) {
        total = total + books[i].price;
    }

    return total;
}

// function to calculate late fine with discount
function calculateLateFine(totalPrice, membershipType) {
    let lateFine = totalPrice * 0.10; // 10% late fine
    let discount = 0;

    if (membershipType === "Normal") {
        discount = lateFine * 0.05;
    } else if (membershipType === "Gold") {
        discount = lateFine * 0.15;
    }

    return lateFine - discount;
}

// function to display borrowing summary
function displayBorrowSummary(borrowRecord) {
    console.log("------ Library Borrow Summary ------");
    console.log("Member Name:", borrowRecord.member.name);
    console.log("Membership Type:", borrowRecord.member.membershipType);
    console.log("Borrowed Books:");

    for (let i = 0; i < borrowRecord.books.length; i++) {
        console.log(
            borrowRecord.books[i].title,
            "-",
            borrowRecord.books[i].author,
            "| Price:", borrowRecord.books[i].price
        );
    }

    let totalPrice = calculateTotalBookPrice(borrowRecord.books);
    let fine = calculateLateFine(totalPrice, borrowRecord.member.membershipType);

    console.log("Total Book Value:", totalPrice);
    console.log("Late Fine After Discount:", fine);
}

// exporting functions
module.exports = {
    createBook,
    createMember,
    borrowBooks,
    displayBorrowSummary
};