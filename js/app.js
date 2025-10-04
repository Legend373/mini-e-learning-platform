// Main application initialization
function init() {
    renderCourses();
    setupEventListeners();
    checkAuthStatus();
}

// Setup event listeners
function setupEventListeners() {
    // Course card click events
    document.getElementById('course-list').addEventListener('click', function (e) {
        if (e.target.classList.contains('btn')) {
            const courseId = parseInt(e.target.getAttribute('data-id'));
            showCourseDetail(courseId);
        }
    });

    // Lesson checkbox events
    document.getElementById('lesson-list').addEventListener('change', function (e) {
        if (e.target.type === 'checkbox') {
            const courseId = parseInt(document.getElementById('course-detail-page').getAttribute('data-course-id'));
            const lessonId = parseInt(e.target.getAttribute('data-lesson-id'));
            toggleLessonCompletion(courseId, lessonId, e.target.checked);
        }
    });

    // Mark complete button
    document.getElementById('mark-complete-btn').addEventListener('click', function () {
        const courseId = parseInt(document.getElementById('course-detail-page').getAttribute('data-course-id'));
        markCourseAsComplete(courseId);
    });

    // Back to courses button
    document.getElementById('back-to-courses').addEventListener('click', showHomePage);

    // Navigation
    document.getElementById('nav-home').addEventListener('click', showHomePage);
    document.getElementById('nav-login').addEventListener('click', showAuthPage);

    // Authentication form
    document.getElementById('auth-form').addEventListener('submit', handleAuthSubmit);
    document.getElementById('auth-switch-link').addEventListener('click', toggleAuthMode);
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', init);