
// Navigate between website pages
function goToPage(pageNum) {

    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });

    // Show the selected page
    const selectedPage = document.getElementById('page' + pageNum);

    if (selectedPage) {
        selectedPage.classList.add('active');
    }
}


// Simple Confetti Effect
function startConfetti() {

    // Get the confetti canvas
    const canvas = document.getElementById('confetti');
    const ctx = canvas.getContext('2d');

    // Set canvas size
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // Store confetti pieces
    const pieces = [];

    // Confetti colors
    const colors = [
        '#9e3f52',
        '#e06c88',
        '#ffb703',
        '#fb8500',
        '#ff4d6d'
    ];

    // Create 100 confetti pieces
    for (let i = 0; i < 100; i++) {

        pieces.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,
            size: Math.random() * 8 + 4,
            color: colors[Math.floor(Math.random() * colors.length)],
            speed: Math.random() * 3 + 2,
            angle: Math.random() * 360
        });

    }

    // Animation frame counter
    let frame = 0;

    // Update confetti animation
    function update() {

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        pieces.forEach(piece => {

            piece.y += piece.speed;
            piece.angle += 2;

            ctx.fillStyle = piece.color;

            ctx.fillRect(
                piece.x,
                piece.y,
                piece.size,
                piece.size
            );

        });

        frame++;

        // Continue animation
        if (frame < 180) {

            requestAnimationFrame(update);

        } else {

            // Clear canvas after animation
            ctx.clearRect(0, 0, canvas.width, canvas.height);

        }

    }

    // Start animation
    update();

}
