document.addEventListener('DOMContentLoaded', () => {
    const navButtons = document.querySelectorAll('.nav-button');
    const novelParts = document.querySelectorAll('.novel-part-card');

    // Function to show a specific novel part and hide others
    const showNovelPart = (targetId) => {
        novelParts.forEach(part => {
            if (part.id === targetId) {
                part.classList.remove('hidden');
                part.scrollIntoView({ behavior: 'smooth', block: 'start' }); // Scroll to the opened card
            } else {
                part.classList.add('hidden');
            }
        });

        navButtons.forEach(button => {
            if (button.dataset.target === targetId) {
                button.classList.add('active');
            } else {
                button.classList.remove('active');
            }
        });
    };

    // Event listeners for navigation buttons
    navButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetId = button.dataset.target;
            showNovelPart(targetId);
        });
    });

    // Optionally, show Part 1 by default on load
    // showNovelPart('part1'); // Uncomment this line if you want Part 1 to be open by default
});