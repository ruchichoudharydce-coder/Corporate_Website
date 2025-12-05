// Timeline Scroll Animation
document.addEventListener('DOMContentLoaded', function () {
    const triggers = document.querySelectorAll('.timeline-triggers .trigger');
    const timelineSlides = document.querySelectorAll('.timeline-slide');
    const timelineTexts = document.querySelectorAll('.timeline-text');
    const progressBar = document.querySelector('.timeline-bar-fill');
    const eraLabels = document.querySelectorAll('.timeline-eras span');

    if (!triggers.length) return;

    let currentEra = 'intro';
    const eras = Array.from(triggers).map(t => t.dataset.era);

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const era = entry.target.dataset.era;
                if (era !== currentEra) {
                    currentEra = era;
                    updateTimeline(era);
                }
            }
        });
    }, {
        root: null,
        rootMargin: '-40% 0px -40% 0px',
        threshold: 0
    });

    triggers.forEach(trigger => observer.observe(trigger));

    function updateTimeline(era) {
        // Update slides
        timelineSlides.forEach(slide => {
            slide.classList.toggle('active', slide.dataset.era === era);
        });

        // Update text
        timelineTexts.forEach(text => {
            text.classList.toggle('active', text.dataset.era === era);
        });

        // Update progress bar
        const index = eras.indexOf(era);
        const progress = ((index + 1) / eras.length) * 100;
        if (progressBar) progressBar.style.width = progress + '%';

        // Update era labels
        eraLabels.forEach(label => {
            const labelEra = label.dataset.era;
            const labelIndex = eras.indexOf(labelEra);
            label.classList.toggle('active', labelIndex <= index);
        });
    }
});
