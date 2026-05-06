document.addEventListener('DOMContentLoaded', () => {
    let issuedBooks = [];
    const existingBooks = localStorage.getItem('issuedBooks');

    if (existingBooks) {
        try {
            issuedBooks = JSON.parse(existingBooks);
        } catch (e) {
            console.error('Error parsing issued books from local storage', e);
        }
    } else {
        // Initialize as empty if not present
        issuedBooks = [];
        localStorage.setItem('issuedBooks', JSON.stringify(issuedBooks));
    }

    const tbody = document.getElementById('issued-books-body');
    if (!tbody) return;

    // Clear existing rows just in case
    tbody.innerHTML = '';

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    issuedBooks.forEach(book => {
        let fine = 0;

        // Calculate fine if due date is valid
        if (book.dueDate) {
            // Check if the due date is in YYYY-MM-DD format
            const dueDateObj = new Date(book.dueDate);
            dueDateObj.setHours(0, 0, 0, 0);

            if (today > dueDateObj) {
                const diffTime = Math.abs(today - dueDateObj);
                const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
                fine = diffDays * 1; // $1 per day
            }
        }

        const tr = document.createElement('tr');

        tr.innerHTML = `
            <td>${book.title}</td>
            <td>${book.issueDate}</td>
            <td>${book.dueDate}</td>
            <td>$${fine.toFixed(2)}</td>
            <td><span class="status-badge">${book.status}</span></td>
        `;

        tbody.appendChild(tr);
    });
});
