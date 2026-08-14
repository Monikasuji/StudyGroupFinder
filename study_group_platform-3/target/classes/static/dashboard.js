document.addEventListener('DOMContentLoaded', async () => {
    // 1. SELECT DOM ELEMENTS
    const navWelcome = document.getElementById('navUser');
    const sidebarName = document.getElementById('sideUser');
    const logoutBtn = document.getElementById('logoutBtn');
    const editProfileBtn = document.getElementById('editProfileBtn');
    const profilePicContainer = document.querySelector('.profile-pic');
    const courseGrid = document.getElementById('myCoursesGrid');

    // 2. AUTHENTICATION CHECK
    const userEmail = localStorage.getItem("userEmail");
    if (!userEmail) {
        window.location.href = "index.html";
        return;
    }

    // 3. LOAD PROFILE DATA (Parallel execution)
    fetch(`/api/auth/profile/${userEmail}`)
        .then(res => res.json())
        .then(user => {
            if (navWelcome) navWelcome.innerText = user.name;
            if (sidebarName) sidebarName.innerText = user.name;
            if (user.profilePic && profilePicContainer) {
                profilePicContainer.innerHTML = `<img src="${user.profilePic}" style="width: 100%; height: 100%; border-radius: 50%; object-fit: cover;">`;
            }
            localStorage.setItem("userName", user.name);
        })
        .catch(err => console.error("Profile load failed:", err));

		// dashboard.js

		// 4. LOAD ENROLLED COURSES
		try {
		    const userEmail = localStorage.getItem("userEmail"); // Ensure we have the email
		    
		    // UPDATE THIS LINE: Use the absolute URL with your backend port (usually 8080)
		    const courseResponse = await fetch(`http://localhost:8080/api/my-courses/${userEmail}`);
		    
		    // Always check if the response is okay before converting to JSON
		    if (!courseResponse.ok) {
		        throw new Error(`Server responded with ${courseResponse.status}`);
		    }

		    const courses = await courseResponse.json();

		    // RENDER THE COURSES
		    const courseGrid = document.getElementById('myCoursesGrid');
		    
		    if (courses.length === 0) {
		        courseGrid.innerHTML = '<p>You haven\'t enrolled in any courses yet. <a href="course.html">Browse courses to enroll!</a></p>';
		    } else {
		        courseGrid.innerHTML = courses.map(course => `
		            <div class="course-card">
		                <div class="course-image" style="background-color: #eef6ff;">${course.icon || '📚'}</div>
		                <div class="course-info">
		                    <h3>${course.title}</h3>
		                    <p>${course.description}</p>
		                    <button class="btn-secondary">View Course</button>
		                </div>
		            </div>
		        `).join('');
		    }
		} catch (err) {
		    console.error("Course fetch failed:", err);
		    // Add this to help you debug on the screen if it fails
		    document.getElementById('myCoursesGrid').innerHTML = `<p style="color:red;">Error loading courses: ${err.message}</p>`;
		}

    // 5. EVENT LISTENERS
    if (editProfileBtn) {
        editProfileBtn.addEventListener('click', () => window.location.href = "profile.html");
    }

    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            Swal.fire({
                title: 'Logout?',
                text: "Are you sure you want to end your session?",
                icon: 'question',
                showCancelButton: true,
                confirmButtonColor: '#FF4B2B',
                confirmButtonText: 'Yes, logout'
            }).then((result) => {
                if (result.isConfirmed) {
                    localStorage.clear();
                    window.location.href = "index.html";
                }
            });
        });
    }
});