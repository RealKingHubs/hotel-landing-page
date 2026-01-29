// Smooth fade-in animation for cards
document.addEventListener("DOMContentLoaded", () => {
    const cards = document.querySelectorAll('.card');
    cards.forEach((card, i) => {
        card.style.opacity = 0;
        setTimeout(() => {
            card.style.transition = "opacity 0.6s ease-in";
            card.style.opacity = 1;
        }, 200 * i);
    });
});

// Replace placeholders with AI-generated images
const imageMap = {
    "city-hotel-1": "https://images.pexels.com/photos/15045090/pexels-photo-15045090.jpeg",
    "beach-resort": "https://images.pexels.com/photos/12387909/pexels-photo-12387909.jpeg",
    "mountain-lodge": "https://images.pexels.com/photos/33818491/pexels-photo-33818491.jpeg"
};

document.querySelectorAll('.card-img').forEach(div => {
    const key = div.dataset.img;
    if (imageMap[key]) {
        div.style.backgroundImage = `url('${imageMap[key]}')`;
    }
});
