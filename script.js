document.addEventListener('DOMContentLoaded', () => {
    const lightboxModal = document.getElementById('lightboxModal');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxVideo = document.getElementById('lightboxVideo');
    const lightboxTitle = document.getElementById('lightboxTitle');
    const lightboxDesc = document.getElementById('lightboxDesc');
    const lightboxTags = document.getElementById('lightboxTags');
    const closeBtn = document.querySelector('.lightbox-close');
    const lightboxContent = document.querySelector('.lightbox-content');
    const workCards = document.querySelectorAll('.work-card');
    const videoPreviews = document.querySelectorAll('.video-preview');

    function openImageLightbox(card) {
        const img = card.querySelector('img');
        const title = card.querySelector('h3').textContent;
        const desc = card.querySelector('p').textContent;
        const tagsHTML = card.querySelector('.work-tags').innerHTML;

        lightboxVideo.pause();
        lightboxVideo.style.display = 'none';
        lightboxVideo.src = '';

        lightboxImg.style.display = 'block';
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;

        lightboxTitle.textContent = title;
        lightboxDesc.textContent = desc;
        lightboxTags.innerHTML = tagsHTML;

        lightboxModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function openVideoLightbox(preview) {
        const video = preview.querySelector('video');
        const title = preview.dataset.title || 'Gameplay Sneak Peek';
        const desc = preview.dataset.desc || '';
        const tags = (preview.dataset.tags || '')
            .split(',')
            .filter(Boolean)
            .map(tag => `<span class="work-tag">${tag.trim()}</span>`)
            .join('');

        lightboxImg.style.display = 'none';
        lightboxImg.src = '';

        lightboxVideo.style.display = 'block';
        lightboxVideo.src = video.currentSrc || video.src;
        lightboxVideo.muted = false;
        lightboxVideo.play();

        lightboxTitle.textContent = title;
        lightboxDesc.textContent = desc;
        lightboxTags.innerHTML = tags;

        lightboxModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        lightboxModal.classList.remove('active');
        document.body.style.overflow = '';
        lightboxVideo.pause();
        lightboxVideo.src = '';
    }

    workCards.forEach((card) => {
        card.addEventListener('click', () => openImageLightbox(card));
    });

    videoPreviews.forEach((preview) => {
        preview.addEventListener('click', () => openVideoLightbox(preview));
    });

    closeBtn.addEventListener('click', closeLightbox);
    lightboxModal.addEventListener('click', closeLightbox);
    lightboxContent.addEventListener('click', (e) => e.stopPropagation());

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightboxModal.classList.contains('active')) {
            closeLightbox();
        }
    });
});