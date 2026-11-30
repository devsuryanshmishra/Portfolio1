```javascript
// Get Form Elements

const idForm = document.getElementById("idForm");

const college = document.getElementById("college");
const name = document.getElementById("name");
const roll = document.getElementById("roll");
const course = document.getElementById("course");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const dob = document.getElementById("dob");
const photo = document.getElementById("photo");

// Generate ID Card

idForm.addEventListener("submit", function(event) {

    event.preventDefault();

    // Update Student Details

    document.getElementById("cardCollege").textContent =
        college.value;

    document.getElementById("cardName").textContent =
        name.value;

    document.getElementById("cardRoll").textContent =
        roll.value;

    document.getElementById("cardCourse").textContent =
        course.value;

    document.getElementById("cardEmail").textContent =
        email.value;

    document.getElementById("cardPhone").textContent =
        phone.value;

    document.getElementById("cardDob").textContent =
        dob.value;

    // Upload Student Photo

    const file = photo.files[0];

    if (file) {

        const reader = new FileReader();

        reader.onload = function(e) {

            document.getElementById("cardPhoto").src =
                e.target.result;

        };

        reader.readAsDataURL(file);

    }

    alert("Your ID Card has been generated successfully! 🎉");

});


// Download ID Card

document.getElementById("downloadBtn")
.addEventListener("click", function() {

    const card = document.getElementById("idCard");

    html2canvas(card, {
        scale: 3,
        useCORS: true
    }).then(canvas => {

        const link = document.createElement("a");

        link.download = "Student-ID-Card.png";

        link.href = canvas.toDataURL("image/png");

        link.click();

    });

});
```