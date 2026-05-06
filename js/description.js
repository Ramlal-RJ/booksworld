document.addEventListener('DOMContentLoaded', () => {
    // Retrieve the book data from sessionStorage
    const bookDataStr = sessionStorage.getItem('selectedBook');
    
    if (bookDataStr) {
        try {
            const bookData = JSON.parse(bookDataStr);
            
            // Get DOM elements on the description page
            const titleEl = document.getElementById('desc-book-title');
            const authorEl = document.getElementById('desc-book-author');
            const imgEl = document.getElementById('desc-book-img');
            
            // Populate the elements with the data
            if (titleEl) titleEl.textContent = bookData.title;
            if (authorEl) authorEl.textContent = bookData.author;
            if (imgEl) {
                imgEl.src = bookData.img;
                imgEl.alt = bookData.title;
            }
            
            // Optional: Dynamic Document Title
            document.title = `${bookData.title} - Books World`;
            
        } catch (e) {
            console.error('Error parsing book data from session storage:', e);
        }
    } else {
        // Fallback for direct access without clicking a book
        const titleEl = document.getElementById('desc-book-title');
        const authorEl = document.getElementById('desc-book-author');
        if (titleEl) titleEl.textContent = 'Book Not Found';
        if (authorEl) authorEl.textContent = 'Please select a book from the Library catalog.';
    }
});
