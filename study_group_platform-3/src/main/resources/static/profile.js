document.addEventListener('DOMContentLoaded', () => {
    const userEmail = localStorage.getItem("userEmail");
    const profileForm = document.getElementById('profileForm');
    const imageUpload = document.getElementById('imageUpload');
    const profileImage = document.getElementById('profileImage');

    if (!userEmail) {
        window.location.href = "index.html";
        return;
    }

    // 1. LOAD EXISTING PROFILE DATA
    fetch(`/api/auth/profile/${userEmail}`)
        .then(res => res.json())
        .then(user => {
            document.getElementById('name').value = user.name || "";
            document.getElementById('email').value = user.email || "";
            document.getElementById('university').value = user.university || "";
            document.getElementById('passingYear').value = user.passingYear || "";
            document.getElementById('gpa').value = user.gpa || "";
            if (user.profilePic) {
                profileImage.src = user.profilePic;
            }
        })
        .catch(err => console.error("Error loading profile:", err));

    // 2. PREVIEW IMAGE BEFORE UPLOAD
    imageUpload.addEventListener('change', function() {
        const file = this.files[0];
        if (file) {
            // Optional: Add size check (e.g., limit to 1MB)
            if (file.size > 1024 * 1024) {
                Swal.fire('Error', 'Image too large. Please select a file under 1MB.', 'error');
                this.value = "";
                return;
            }
            const reader = new FileReader();
            reader.onload = (e) => profileImage.src = e.target.result;
            reader.readAsDataURL(file);
        }
    });

    // 3. UPDATE PROFILE
    profileForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Data cleaning: Ensure numbers are numbers and strings are trimmed
        const updatedData = {
            name: document.getElementById('name').value.trim(),
            email: document.getElementById('email').value, // Used as ID on backend
            university: document.getElementById('university').value.trim(),
            passingYear: parseInt(document.getElementById('passingYear').value) || 0,
            gpa: parseFloat(document.getElementById('gpa').value) || 0,
            profilePic: profileImage.src 
        };

        try {
            const response = await fetch(`/api/auth/update`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(updatedData)
            });

            if (response.ok) {
                Swal.fire({
                    icon: 'success',
                    title: 'Profile Updated!',
                    text: 'Your changes have been saved successfully.',
                    confirmButtonColor: '#FF4B2B'
                });
            } else {
                const errorData = await response.json();
                throw new Error(errorData.message || "Update failed");
            }
        } catch (err) {
            Swal.fire({ 
                icon: 'error', 
                title: 'Update Failed', 
                text: err.message || 'Could not connect to the server.' 
            });
            console.error(err);
        }
    });
});