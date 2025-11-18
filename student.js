// Student portal functionality
const reviewSearchForm = document.getElementById('reviewSearchForm');
const reviewsList = document.getElementById('reviewsList');

// Check for URL parameters (from librarian portal navigation)
window.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const courseParam = urlParams.get('course');
    
    if (courseParam) {
        document.getElementById('courseCode').value = courseParam;
        // Auto-submit the form
        reviewSearchForm.dispatchEvent(new Event('submit'));
    }
});

reviewSearchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const course = document.getElementById('courseCode').value.trim().toUpperCase();
    const prof = document.getElementById('professor').value.trim();
    
    const filtered = reviews.filter(r => {
        const matchesCourse = course ? r.courseCode.toUpperCase() === course : true;
        const matchesProf = prof ? r.professor === prof : true;
        return matchesCourse && matchesProf;
    });

    renderReviews(filtered, course || prof ? `${course} ${prof}` : '');
    scrollToResults();
});

function renderReviews(list, subtitle = '') {
    reviewsList.innerHTML = '';
    
    if (!list || list.length === 0) {
        reviewsList.innerHTML = `<div class="alert alert-info">No reviews found.</div>`;
        return;
    }
    
    list.forEach((r) => {
        const card = document.createElement('div');
        card.className = 'review-card';
        card.innerHTML = `
            <div class="review-header d-flex justify-content-between align-items-center">
                <div class="reviewer-info d-flex align-items-center">
                    <div class="reviewer-avatar me-3">${escapeHtml(r.reviewer.split(' ').map(n => n[0]).slice(0, 2).join(''))}</div>
                    <div>
                        <div><strong>${escapeHtml(r.reviewer)}</strong> <small class="text-muted">• ${escapeHtml(r.professor)}</small></div>
                        <div class="text-muted small">${escapeHtml(r.courseCode)}</div>
                    </div>
                </div>
                <div class="rating">${renderStars(r.rating)} <small class="text-muted ms-2">${r.rating}</small></div>
            </div>
            <div class="review-body mt-2">${escapeHtml(r.text)}</div>
            ${r.tip ? `<div class="professor-tip"><h6>Professor Tip</h6><div>${escapeHtml(r.tip)}</div></div>` : ``}
        `;
        reviewsList.appendChild(card);
    });
}

function scrollToResults() {
    const rect = reviewsList.getBoundingClientRect();
    window.scrollTo({ 
        top: window.scrollY + rect.top - 80, 
        behavior: 'smooth' 
    });
}