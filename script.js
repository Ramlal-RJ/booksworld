document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Navigation Toggle
    const mobileToggle = document.getElementById('mobile-toggle');
    const navLinks = document.getElementById('nav-links');
    
    if (mobileToggle && navLinks) {
        mobileToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            // Toggle icon between bars and xmark
            const icon = mobileToggle.querySelector('i');
            if (icon.classList.contains('fa-bars')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-xmark');
            } else {
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            }
        });
    }

    // 2. Global Book Card Click Handler
    // Find all book cards on the current page
    const bookCards = document.querySelectorAll('.book-card');
    
    bookCards.forEach(card => {
        // Ensure it's clickable
        card.style.cursor = 'pointer';
        
        card.addEventListener('click', () => {
            // Extract information from the clicked card
            const imgEl = card.querySelector('.book-cover');
            const titleEl = card.querySelector('.book-title');
            const authorEl = card.querySelector('.book-author');
            
            if (imgEl && titleEl && authorEl) {
                // Save to sessionStorage
                const bookData = {
                    img: imgEl.src,
                    title: titleEl.textContent,
                    author: authorEl.textContent
                };
                
                sessionStorage.setItem('selectedBook', JSON.stringify(bookData));
                
                // Navigate to the description page
                window.location.href = 'description.html';
            }
        });
        
        // Add subtle hover effect dynamically if needed
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-5px)';
            card.style.transition = 'transform 0.3s ease, box-shadow 0.3s ease';
            card.style.boxShadow = '0 10px 20px rgba(0,0,0,0.1)';
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0)';
            card.style.boxShadow = '';
        });
    });
});
