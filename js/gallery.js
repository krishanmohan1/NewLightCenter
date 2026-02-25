document.addEventListener('DOMContentLoaded', () => {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to the clicked button
            button.classList.add('active');

            const filter = button.dataset.filter; // Get the filter category (e.g., 'wedding')

            galleryItems.forEach(item => {
                if (filter === 'all' || item.classList.contains(filter)) {
                    item.style.display = 'block'; // Show item
                    item.classList.add('fade-in-item'); // Re-apply fade-in animation
                } else {
                    item.style.display = 'none'; // Hide item
                    item.classList.remove('fade-in-item'); // Remove animation class when hidden
                }
            });
        });
    });

    // Optional: Add a smooth scroll to gallery when a filter is clicked
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            document.getElementById('gallery').scrollIntoView({ behavior: 'smooth' });
        });
    });
});