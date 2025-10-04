// Course data
const courses = [
    {
        id: 1,
        title: "Web Development Fundamentals",
        description: "Learn the basics of HTML, CSS, and JavaScript to build your first website.",
        instructor: "Sarah Johnson",
        duration: "6 hours",
        lessons: 12,
        image: "Web Dev",
        lessons: [
            { id: 1, title: "Introduction to HTML", duration: "30 min", completed: false },
            { id: 2, title: "HTML Elements and Attributes", duration: "45 min", completed: false },
            { id: 3, title: "CSS Basics and Selectors", duration: "40 min", completed: false },
            { id: 4, title: "CSS Layout with Flexbox", duration: "50 min", completed: false },
            { id: 5, title: "Introduction to JavaScript", duration: "35 min", completed: false },
            { id: 6, title: "DOM Manipulation", duration: "45 min", completed: false }
        ],
        completed: false
    },
    {
        id: 2,
        title: "Data Science Essentials",
        description: "Introduction to data analysis, visualization, and basic machine learning concepts.",
        instructor: "Michael Chen",
        duration: "8 hours",
        lessons: 15,
        image: "Data Science",
        lessons: [
            { id: 1, title: "What is Data Science?", duration: "25 min", completed: false },
            { id: 2, title: "Data Collection Methods", duration: "40 min", completed: false },
            { id: 3, title: "Data Cleaning Techniques", duration: "50 min", completed: false },
            { id: 4, title: "Exploratory Data Analysis", duration: "55 min", completed: false },
            { id: 5, title: "Data Visualization Principles", duration: "45 min", completed: false },
            { id: 6, title: "Introduction to Python for Data Science", duration: "60 min", completed: false }
        ],
        completed: false
    },
    {
        id: 3,
        title: "Digital Marketing Strategy",
        description: "Learn how to create effective digital marketing campaigns across multiple channels.",
        instructor: "Emily Rodriguez",
        duration: "5 hours",
        lessons: 10,
        image: "Digital Marketing",
        lessons: [
            { id: 1, title: "Digital Marketing Landscape", duration: "30 min", completed: false },
            { id: 2, title: "Creating a Marketing Persona", duration: "35 min", completed: false },
            { id: 3, title: "SEO Fundamentals", duration: "45 min", completed: false },
            { id: 4, title: "Content Marketing Strategy", duration: "40 min", completed: false },
            { id: 5, title: "Social Media Marketing", duration: "50 min", completed: false },
            { id: 6, title: "Email Marketing Best Practices", duration: "35 min", completed: false }
        ],
        completed: false
    }
];

// Course-related functions
function renderCourses() {
    const courseList = document.getElementById('course-list');
    courseList.innerHTML = '';

    courses.forEach(course => {
        const courseCard = document.createElement('div');
        courseCard.className = 'course-card';
        courseCard.innerHTML = `
            <div class="course-image">${course.image}</div>
            <div class="course-content">
                <h3 class="course-title">${course.title}</h3>
                <p class="course-description">${course.description}</p>
                <div class="course-meta">
                    <span>Instructor: ${course.instructor}</span>
                    <span>${course.duration}</span>
                </div>
                <button class="btn" data-id="${course.id}">View Course</button>
            </div>
        `;
        courseList.appendChild(courseCard);
    });
}

function showCourseDetail(courseId) {
    const course = courses.find(c => c.id === courseId);
    if (!course) return;

    // Update course detail page
    document.getElementById('detail-course-image').textContent = course.image;
    document.getElementById('detail-course-title').textContent = course.title;
    document.getElementById('detail-course-instructor').textContent = `Instructor: ${course.instructor}`;
    document.getElementById('detail-course-description').textContent = course.description;

    // Set course ID on detail page for reference
    document.getElementById('course-detail-page').setAttribute('data-course-id', courseId);

    // Render lessons
    renderLessons(course);

    // Update progress
    updateProgress(course);

    // Update mark complete button
    updateMarkCompleteButton(course);

    // Show detail page, hide others
    document.getElementById('home-page').classList.add('hidden');
    document.getElementById('auth-page').classList.add('hidden');
    document.getElementById('course-detail-page').classList.remove('hidden');
}

function renderLessons(course) {
    const lessonList = document.getElementById('lesson-list');
    lessonList.innerHTML = '';

    course.lessons.forEach(lesson => {
        const lessonItem = document.createElement('li');
        lessonItem.className = 'lesson-item';
        lessonItem.innerHTML = `
            <input type="checkbox" class="lesson-checkbox" data-lesson-id="${lesson.id}" ${lesson.completed ? 'checked' : ''}>
            <span class="lesson-title">${lesson.title}</span>
            <span class="lesson-duration">${lesson.duration}</span>
        `;
        lessonList.appendChild(lessonItem);
    });
}

function updateProgress(course) {
    const completedLessons = course.lessons.filter(lesson => lesson.completed).length;
    const totalLessons = course.lessons.length;
    const progressPercentage = totalLessons > 0 ? (completedLessons / totalLessons) * 100 : 0;

    document.getElementById('progress-fill').style.width = `${progressPercentage}%`;
    document.getElementById('progress-text').textContent = `${Math.round(progressPercentage)}% Complete (${completedLessons}/${totalLessons} lessons)`;
}

function updateMarkCompleteButton(course) {
    const markCompleteBtn = document.getElementById('mark-complete-btn');
    if (course.completed) {
        markCompleteBtn.textContent = 'Course Completed';
        markCompleteBtn.classList.remove('btn-complete');
        markCompleteBtn.classList.add('btn-completed');
        markCompleteBtn.disabled = true;
    } else {
        markCompleteBtn.textContent = 'Mark as Complete';
        markCompleteBtn.classList.add('btn-complete');
        markCompleteBtn.classList.remove('btn-completed');
        markCompleteBtn.disabled = false;
    }
}

function toggleLessonCompletion(courseId, lessonId, completed) {
    const course = courses.find(c => c.id === courseId);
    if (!course) return;

    const lesson = course.lessons.find(l => l.id === lessonId);
    if (lesson) {
        lesson.completed = completed;
        updateProgress(course);

        // Check if all lessons are completed
        const allCompleted = course.lessons.every(l => l.completed);
        if (allCompleted && !course.completed) {
            markCourseAsComplete(courseId);
        }
    }
}

function markCourseAsComplete(courseId) {
    const course = courses.find(c => c.id === courseId);
    if (!course) return;

    course.completed = true;

    // Mark all lessons as completed
    course.lessons.forEach(lesson => {
        lesson.completed = true;
    });

    updateProgress(course);
    updateMarkCompleteButton(course);

    // Update lesson checkboxes
    const checkboxes = document.querySelectorAll('.lesson-checkbox');
    checkboxes.forEach(checkbox => {
        checkbox.checked = true;
        checkbox.disabled = true;
    });

    alert(`Congratulations! You've completed "${course.title}"`);
}

function showHomePage() {
    document.getElementById('home-page').classList.remove('hidden');
    document.getElementById('course-detail-page').classList.add('hidden');
    document.getElementById('auth-page').classList.add('hidden');
}