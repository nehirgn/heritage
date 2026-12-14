const revealItems = document.querySelectorAll(
    ".story-card, .introduction-text, .gallery-preview, .gallery-section, .about-story, .approach-item, .project-team, .biography-text, .location-section, .biography-sources"
);

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.05 });

revealItems.forEach(function(item) {
    item.classList.add("reveal");
    observer.observe(item);
});