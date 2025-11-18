// Shared data for students and reviews
// FILLER DATA - to be replaced with real data from database
const studentsData = {
    "202100234": {
        name: "Amina Al-Mansoori",
        semester: {
            spring2025: [
                { courseCode: "CSC 301", courseName: "Algorithms", title: "Introduction to Algorithms", author: "Cormen, Leiserson, Rivest", edition: "3rd", isbn: "0262033844", rating: 4.7 },
                { courseCode: "MAT 201", courseName: "Linear Algebra", title: "Linear Algebra and Its Applications", author: "Lay", edition: "5th", isbn: "032198238X", rating: 4.2 }
            ],
            fall2024: [
                { courseCode: "CSC 201", courseName: "Data Structures", title: "Data Structures in C++", author: "Goodrich", edition: "2nd", isbn: "1118290275", rating: 4.0 }
            ]
        }
    },
    "202200555": {
        name: "Omar Rahman",
        semester: {
            spring2025: [
                { courseCode: "ENG 101", courseName: "English Composition", title: "They Say / I Say", author: "Graff", edition: "4th", isbn: "0393933614", rating: 4.1 },
                { courseCode: "CSC 301", courseName: "Algorithms", title: "Algorithm Design", author: "Kleinberg", edition: "1st", isbn: "0321295358", rating: 4.0 }
            ],
            fall2024: []
        }
    }
};

const reviews = [
    { courseCode: "CMP257", professor: "Dr. Ali", rating: 5, text: "Essential for the course. Well-structured chapters and good exercises.", reviewer: "L. Ahmed", tip: "Start reading Chapter 7 before professor gets there, it is really heavy and dense." },
    { courseCode: "CSC 301", professor: "Prof. Johnson", rating: 4, text: "Good textbook but dense. Use lecture notes to supplement.", reviewer: "M. Tariq", tip: "Practice the algorithm proofs; exams focus on proof understanding." },
    { courseCode: "MAT 201", professor: "Dr. Williams", rating: 4, text: "Great conceptual coverage; some examples are outdated.", reviewer: "S. Nasser", tip: "Attend the weekly tutorial sessions; they cover common pitfalls." },
    { courseCode: "ENG 101", professor: "Prof. Brown", rating: 5, text: "Concise and helpful for essay structure. Highly recommended.", reviewer: "K. Al-Zahra", tip: "Keep a running list of quotes for essays." }
];

// Utility functions
function renderStars(n) {
    const full = Math.floor(n);
    const half = (n - full) >= 0.5;
    let out = '';
    for (let i = 0; i < full; i++) out += '<i class="fas fa-star"></i>';
    if (half) out += '<i class="fas fa-star-half-alt"></i>';
    const empty = 5 - full - (half ? 1 : 0);
    for (let i = 0; i < empty; i++) out += '<i class="far fa-star"></i>';
    return out;
}

function escapeHtml(str) {
    if (!str && str !== 0) return '';
    return String(str).replace(/[&<>"'`=/]/g, function(s) {
        return ({
            '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;', '/': '&#x2F;', '=': '&#x3D;', '`': '&#x60;'
        })[s];
    });
}

function escapeAttr(s) { 
    return escapeHtml(s); 
}

function unescapeHtml(s) { 
    return String(s)
        .replace(/&amp;/g, '&')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
        .replace(/&#x2F;/g, '/')
        .replace(/&#x3D;/g, '=')
        .replace(/&#x60;/g, '`'); 
}