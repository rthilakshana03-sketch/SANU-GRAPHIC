document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const modal = document.getElementById('uploadModal');
    const uploadBtn = document.getElementById('uploadBtn');
    const closeBtn = document.querySelector('.close');
    const uploadForm = document.getElementById('uploadForm');
    const galleryGrid = document.getElementById('galleryGrid');
    const imageInput = document.getElementById('designImage');
    const titleInput = document.getElementById('designTitle');
    const imagePreview = document.getElementById('imagePreview');

    // --- State Management (LocalStorage) ---
    // Load existing items or initialize empty array
    let galleryItems = JSON.parse(localStorage.getItem('sanuGalleryItems')) || [];

    // --- Functions ---

    // 1. Render Gallery
    const renderGallery = () => {
        galleryGrid.innerHTML = ''; // Clear current grid

        if (galleryItems.length === 0) {
            galleryGrid.innerHTML = '<p style="color: grey; grid-column: 1/-1; text-align: center;">No designs yet. Click "Add Design" to upload!</p>';
            return;
        }

        galleryItems.forEach((item, index) => {
            const card = document.createElement('div');
            card.className = 'gallery-item';
            
            card.innerHTML = `
                <img src="${item.image}" alt="${item.title}">
                <div class="overlay">
                    <h3>${item.title}</h3>
                </div>
                <button class="delete-btn" onclick="deleteItem(${index})"><i class="fas fa-trash"></i></button>
            `;
            
            galleryGrid.appendChild(card);
        });
    };

    // 2. Save to Local Storage
    const saveToStorage = () => {
        localStorage.setItem('sanuGalleryItems', JSON.stringify(galleryItems));
        renderGallery();
    };

    // 3. Handle File Preview
    imageInput.addEventListener('change', function() {
        const file = this.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                imagePreview.innerHTML = `<img src="${e.target.result}" style="max-width:100%; height:100%;">`;
            }
            reader.readAsDataURL(file);
        } else {
            imagePreview.innerHTML = '<span>No image selected</span>';
        }
    });

    // 4. Handle Form Submit (Upload)
    uploadForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const file = imageInput.files[0];
        const title = titleInput.value;

        if (file && title) {
            const reader = new FileReader();
            
            reader.onload = function(e) {
                // Create new item object
                const newItem = {
                    title: title,
                    image: e.target.result, // Base64 string
                    date: new Date().toISOString()
                };

                // Add to start of array
                galleryItems.unshift(newItem);
                
                // Save and Render
                saveToStorage();
                
                // Reset Form & Close Modal
                uploadForm.reset();
                imagePreview.innerHTML = '<span>No image selected</span>';
                modal.style.display = "none";
                alert("Design uploaded successfully!");
            };

            reader.readAsDataURL(file);
        }
    });

    // --- Expose Delete Function Globally ---
    window.deleteItem = (index) => {
        if(confirm("Are you sure you want to delete this design?")) {
            galleryItems.splice(index, 1);
            saveToStorage();
        }
    };

    // --- Modal Logic ---
    uploadBtn.onclick = () => {
        modal.style.display = "block";
    }

    closeBtn.onclick = () => {
        modal.style.display = "none";
    }

    window.onclick = (event) => {
        if (event.target == modal) {
            modal.style.display = "none";
        }
    }

    // Initial Render
    renderGallery();
});
