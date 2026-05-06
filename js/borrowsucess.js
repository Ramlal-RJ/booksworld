document.addEventListener('DOMContentLoaded', () => {
    // Retrieve data from sessionStorage
    const bookDataStr = sessionStorage.getItem('selectedBook');
    const datesDataStr = sessionStorage.getItem('borrowDates');
    
    if (bookDataStr && datesDataStr) {
        try {
            const bookData = JSON.parse(bookDataStr);
            const datesData = JSON.parse(datesDataStr);
            
            // Get elements
            const titleEl = document.getElementById('success-book-title');
            const datesEl = document.getElementById('success-book-dates');
            const imgEl = document.getElementById('success-book-img');
            
            // Populate data
            if (titleEl) titleEl.textContent = bookData.title;
            
            if (datesEl) {
                datesEl.innerHTML = `Issue Date: ${datesData.issueDate} &middot; Return Date: ${datesData.returnDate}`;
            }
            
            if (imgEl) {
                imgEl.src = bookData.img;
                imgEl.alt = bookData.title;
            }
            
        } catch (e) {
            console.error('Error populating success page data:', e);
        }
    }
});
