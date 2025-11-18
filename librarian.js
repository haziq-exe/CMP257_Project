// Librarian portal functionality
const studentSearchForm = document.getElementById('studentSearchForm');
const loadingSpinner = document.getElementById('loadingSpinner');
const librarianResults = document.getElementById('librarianResults');
const displayStudentId = document.getElementById('displayStudentId');
const textbooksList = document.getElementById('textbooksList');

studentSearchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const id = document.getElementById('studentId').value.trim();
    const sem = document.getElementById('semester').value;
    librarianResults.style.display = 'none';
    textbooksList.innerHTML = '';
    
    if (!id) { 
        alert('Enter a Student ID'); 
        return; 
    }
    
    displayStudentId.textContent = id;
    
    // Show loading spinner
    loadingSpinner.classList.add('active');
    
    // Simulate async retrieval
    setTimeout(() => {
        loadingSpinner.classList.remove('active');
        const record = studentsData[id];
        
        if (!record || !record.semester || !record.semester[sem] || record.semester[sem].length === 0) {
            librarianResults.style.display = 'block';
            textbooksList.innerHTML = `
                <div class="col-12">
                    <div class="alert alert-warning">No textbooks found for Student ID <strong>${escapeHtml(id)}</strong> for the selected semester.</div>
                </div>`;
            return;
        }
        
        renderTextbooks(record.semester[sem]);
        librarianResults.style.display = 'block';
    }, 800);
});

function renderTextbooks(list) {
    textbooksList.innerHTML = '';
    list.forEach((b) => {
        const col = document.createElement('div');
        col.className = 'col-md-4 mb-4';
        col.innerHTML = `
            <div class="book-card h-100">
                <div class="book-cover"><i class="fas fa-book"></i></div>
                <div class="book-info">
                    <div class="book-course">${escapeHtml(b.courseCode)}</div>
                    <div class="book-title">${escapeHtml(b.title)}</div>
                    <div class="book-author">${escapeHtml(b.author)} • ${escapeHtml(b.edition)} ed.</div>
                    <div class="rating mt-2">${renderStars(b.rating || 0)} <small class="text-muted ms-2">${(b.rating || 0).toFixed(1)}</small></div>
                    <div style="margin-top:auto;">
                        <button class="btn btn-outline-primary btn-sm" onclick="openBookDetails('${escapeAttr(b.title)}','${escapeAttr(b.author)}','${escapeAttr(b.isbn)}','${escapeAttr(b.courseCode)}')">
                            <i class="fas fa-info-circle me-1"></i>Details
                        </button>
                        <button class="btn btn-custom btn-sm float-end" onclick="viewCourseReviews('${escapeAttr(b.courseCode)}')">
                            <i class="fas fa-star me-1"></i>Reviews
                        </button>
                    </div>
                </div>
            </div>
        `;
        textbooksList.appendChild(col);
    });
}

function openBookDetails(title, author, isbn, courseCode) {
    const body = document.getElementById('reviewModalBody');
    body.innerHTML = `
        <h5>${unescapeHtml(title)}</h5>
        <p class="text-muted mb-1"><strong>Author:</strong> ${unescapeHtml(author)}</p>
        <p class="text-muted mb-1"><strong>ISBN:</strong> ${unescapeHtml(isbn)}</p>
        <p class="text-muted mb-1"><strong>Course:</strong> ${unescapeHtml(courseCode)}</p>
        <hr/>
        <p>No live checkout integration in this demo. Use the textbook title and ISBN to check availability in the library catalog.</p>
    `;
    const modal = new bootstrap.Modal(document.getElementById('reviewModal'));
    modal.show();
}

function viewCourseReviews(courseCode) {
    // Navigate to student portal with course code as URL parameter
    window.location.href = `student.html?course=${encodeURIComponent(courseCode)}`;
}