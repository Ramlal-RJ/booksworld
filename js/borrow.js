document.addEventListener('DOMContentLoaded', () => {
    // Retrieve the book data from sessionStorage
    const bookDataStr = sessionStorage.getItem('selectedBook');

    if (bookDataStr) {
        try {
            const bookData = JSON.parse(bookDataStr);

            // Get DOM elements on the borrow page
            const titleEl = document.getElementById('borrow-book-title');
            const authorEl = document.getElementById('borrow-book-author');
            const imgEl = document.getElementById('borrow-book-img');

            // Populate the elements with the data
            if (titleEl) titleEl.textContent = bookData.title;

            // Format author string
            if (authorEl) {
                const authorText = bookData.author.startsWith('By ') ? bookData.author : `By ${bookData.author}`;
                authorEl.textContent = authorText;
            }

            if (imgEl) {
                imgEl.src = bookData.img;
                imgEl.alt = bookData.title;
            }

            // Optional: Dynamic Document Title
            document.title = `Borrow ${bookData.title} - Books World`;

        } catch (e) {
            console.error('Error parsing book data from session storage:', e);
        }
    } else {
        // Fallback for direct access without clicking a book
        const titleEl = document.getElementById('borrow-book-title');
        const authorEl = document.getElementById('borrow-book-author');
        if (titleEl) titleEl.textContent = 'Book Not Found';
        if (authorEl) authorEl.textContent = 'Please select a book from the Library catalog.';
    }

    // Dynamic Issue & Return Dates
    const issueDateEl = document.getElementById('issue-date');
    const returnDateEl = document.getElementById('return-date');

    const today = new Date();

    // Earliest return date is tomorrow
    const minReturnDate = new Date();
    minReturnDate.setDate(today.getDate() + 1);

    // Default 30-day borrow period
    const defaultReturnDate = new Date();
    defaultReturnDate.setDate(today.getDate() + 30);

    const formatDisplayOptions = { year: 'numeric', month: 'long', day: 'numeric' };

    // Helper to format Date to YYYY-MM-DD for input[type="date"]
    const formatDateForInput = (date) => {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    };

    if (issueDateEl) {
        issueDateEl.textContent = today.toLocaleDateString('en-US', formatDisplayOptions);
    }

    if (returnDateEl) {
        returnDateEl.min = formatDateForInput(minReturnDate);
        returnDateEl.value = formatDateForInput(defaultReturnDate);
    }

    // Handle Confirm Borrow click
    const confirmBtn = document.querySelector('.btn-confirm');
    if (confirmBtn) {
        confirmBtn.addEventListener('click', (e) => {
            e.preventDefault();

            const returnDateValue = returnDateEl ? returnDateEl.value : formatDateForInput(defaultReturnDate);
            const issueDateValue = formatDateForInput(today);

            sessionStorage.setItem('borrowDates', JSON.stringify({
                issueDate: issueDateValue,
                returnDate: returnDateValue
            }));

            // Save to localStorage for issuedbooks.html
            const bookDataStr = sessionStorage.getItem('selectedBook');
            let bookTitle = 'Unknown Book';
            if (bookDataStr) {
                try {
                    const bookData = JSON.parse(bookDataStr);
                    bookTitle = bookData.title;
                } catch (e) { }
            }

            const newIssuedBook = {
                title: bookTitle,
                issueDate: issueDateValue,
                dueDate: returnDateValue,
                status: 'Issued'
            };

            let issuedBooks = [];
            const existingBooks = localStorage.getItem('issuedBooks');
            if (existingBooks) {
                try {
                    issuedBooks = JSON.parse(existingBooks);
                } catch (e) { }
            } else {
                // Initialize as empty if none exists
                issuedBooks = [];
            }

            issuedBooks.push(newIssuedBook);
            localStorage.setItem('issuedBooks', JSON.stringify(issuedBooks));

            window.location.href = 'borrowsucess.html';
        });
    }
});
