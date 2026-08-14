/* StudyConnect Course Discovery Logic */

document.addEventListener('DOMContentLoaded', async () => {
    const courseGrid = document.getElementById('courseGrid');
    const searchInput = document.getElementById('courseSearch');
    const filterSelect = document.getElementById('categoryFilter');

    // 1. BOOTSTRAP: Retrieve User Name
    const navWelcome = document.getElementById('navUser');
    const userName = localStorage.getItem("userName");
    if (userName && navWelcome) navWelcome.innerText = userName;

	// Updated 2. FETCH DATA FROM SPRING BOOT
	try {
	    const userEmail = localStorage.getItem("userEmail");
	    
	    // Fetch all courses AND the current user's enrollments simultaneously
	    const [allCoursesRes, myCoursesRes] = await Promise.all([
	        fetch('http://localhost:8080/api/courses'),
	        fetch(`http://localhost:8080/api/my-courses/${userEmail}`)
	    ]);

	    const allCourses = await allCoursesRes.json();
	    const myCourses = await myCoursesRes.json();
	    
	    // Extract just the IDs of the courses you are enrolled in
	    const enrolledIds = myCourses.map(c => c.id);

	    // 3. RENDER CARDS DYNAMICALLY, passing the enrolledIds
	    renderCourses(allCourses, enrolledIds);

	    // 4. ATTACH FILTERS AFTER RENDERING
	    searchInput.addEventListener('input', filterCourses);
	    filterSelect.addEventListener('change', filterCourses);
	    courseGrid.addEventListener('click', handleEnrollment);

	} catch (error) {
	    console.error("Error fetching courses:", error);
	    courseGrid.innerHTML = "<p>Failed to load courses. Please try again.</p>";
	}

    // --- HELPER FUNCTIONS ---

	function renderCourses(courses, enrolledIds = []) {
	    courseGrid.innerHTML = courses.map(course => {
	        // Check if this specific course ID is in your enrollment list
	        const isEnrolled = enrolledIds.includes(course.id);

	        return `
	            <div class="course-card" data-category="${course.category}">
	                <div class="course-image" style="background-color: #eef6ff;">${course.icon || '📚'}</div>
	                <div class="course-info">
	                    <h3>${course.title}</h3>
	                    <p>${course.description}</p>
	                    
	                    ${isEnrolled 
	                        ? `<button class="btn-enrolled" disabled style="background-color: #28a745; color: white;">Enrolled</button>` 
	                        : `<button class="btn-enroll" data-id="${course.id}">Enroll</button>`
	                    }
	                </div>
	            </div>
	        `;
	    }).join('');
	}
    function filterCourses() {
        const query = searchInput.value.toLowerCase();
        const category = filterSelect.value;
        const cards = document.querySelectorAll('.course-card'); // Select dynamically

        cards.forEach(card => {
            const title = card.querySelector('h3').innerText.toLowerCase();
            const cardCat = card.getAttribute('data-category');
            
            const matchesSearch = title.includes(query);
            const matchesCat = (category === 'all' || cardCat === category);

            card.style.display = (matchesSearch && matchesCat) ? "block" : "none";
        });
    }

    async function handleEnrollment(event) {
        if (event.target.classList.contains('btn-enroll')) {
            const button = event.target;
            const courseId = button.getAttribute('data-id');
            const userEmail = localStorage.getItem("userEmail");

            // API POST to database
            const response = await fetch('http://localhost:8080/api/enroll', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: userEmail, courseId: courseId })
            });

            if (response.ok) {
                alert("Enrolled successfully!");
                button.innerText = "Enrolled";
                button.style.backgroundColor = "#28a745";
                button.disabled = true;
            } else {
                alert("Enrollment failed.");
            }
        }
    }
});