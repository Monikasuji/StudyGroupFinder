document.addEventListener('DOMContentLoaded', async () => {
    const groupGrid = document.getElementById('groupGrid');
    const searchInput = document.getElementById('groupSearch');
    const filterCourse = document.getElementById('filterCourse');
    const filterSize = document.getElementById('filterSize');
    const filterStatus = document.getElementById('filterStatus');

    document.getElementById('navUser').innerText = localStorage.getItem("userName") || "Student";

    async function init() {
        try {
            const response = await fetch('http://localhost:8080/api/groups');
            if (!response.ok) throw new Error("Server error");
            const groups = await response.json();
            renderGroups(groups);
        } catch (err) {
            console.error(err);
            groupGrid.innerHTML = `<p style="color:red; text-align:center;">Failed to connect to Spring Boot.</p>`;
        }
    }

    function renderGroups(groups) {
        if (!groups || groups.length === 0) {
            groupGrid.innerHTML = "<p style='grid-column: 1/-1; text-align:center;'>No groups found.</p>";
            return;
        }

        groupGrid.innerHTML = groups.map(g => `
            <div class="course-card" 
                 data-course="${g.gcourseId}" 
                 data-status="${g.gisPrivate ? 'private' : 'public'}"
                 data-size="${g.gmaxMembers}">
                <h3>${g.gname || 'Unnamed Group'}</h3>
                <p>${g.gdescription || 'No description provided'}</p>
                <div style="margin: 10px 0; font-size: 0.85rem; color: #666;">
                    <span>Course ID: ${g.gcourseId}</span><br>
                    <span>Capacity: ${g.gmaxMembers} members</span>
                </div>
                <button class="btn-enroll" style="margin-top:10px">Join Group</button>
            </div>
        `).join('');
    }

    function applyFilters() {
        const term = searchInput.value.toLowerCase();
        const selectedCourse = filterCourse.value;
        const selectedStatus = filterStatus.value;
        const selectedSize = filterSize.value;

        document.querySelectorAll('.course-card').forEach(card => {
            const text = card.innerText.toLowerCase();
            const cardCourse = card.dataset.course;
            const cardStatus = card.dataset.status;
            const cardSize = parseInt(card.dataset.size) || 0;

            const matchesSearch = text.includes(term);
            const matchesCourse = selectedCourse === "all" || cardCourse === selectedCourse;
            const matchesStatus = selectedStatus === "all" || cardStatus === selectedStatus;
            
            let matchesSize = true;
            if (selectedSize === "small") matchesSize = cardSize <= 10;
            if (selectedSize === "large") matchesSize = cardSize >= 50;

            card.style.display = (matchesSearch && matchesCourse && matchesStatus && matchesSize) ? "block" : "none";
        });
    }

    searchInput.addEventListener('input', applyFilters);
    [filterCourse, filterSize, filterStatus].forEach(el => el.addEventListener('change', applyFilters));

    window.openModal = () => document.getElementById('groupModal').style.display = 'flex';
    window.closeModal = () => document.getElementById('groupModal').style.display = 'none';

    window.submitGroup = async () => {
        // Payload keys now match your Java Group model exactly
        const payload = {
            gname: document.getElementById('gName').value,
            gdescription: document.getElementById('gDesc').value,
            gcourseId: parseInt(document.getElementById('gCourseId').value),
            gmaxMembers: parseInt(document.getElementById('gMaxMembers').value),
            gisPrivate: document.querySelector('input[name="privacy"]:checked').value === "private",
            gcreatedBy: localStorage.getItem("userEmail")
        };

        const res = await fetch('http://localhost:8080/api/groups/create', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        if (res.ok) { 
            closeModal(); 
            init(); 
        } else {
            alert("Error creating group. Check if all fields are filled.");
        }
    };

    init();
});