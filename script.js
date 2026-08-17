const questions = document.querySelectorAll(".faq-question");

questions.forEach(function(question) {
    question.addEventListener("click", function() {
        const answer = question.nextElementSibling;
        answer.classList.toggle("active");
    });
});

function toggleMenu() {
    document.getElementById("menu").classList.toggle("active");
}

function openModal() {
    document.getElementById("modal").classList.add("show");
}

function closeModal() {
    document.getElementById("modal").classList.remove("show");
}

function closeNotification() {
    document.getElementById("notification").style.display = "none";
}

function showMessage() {
    alert("Thank you! Your message has been received.");
}

const slides = [
    {
        image: "https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?w=900",
        title: "College Fest",
        text: "Join our annual college celebration."
    },
    {
        image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=900",
        title: "Tech Workshop",
        text: "Learn new technologies from experts."
    },
    {
        image: "https://images.unsplash.com/photo-1503428593586-e225b39bddfe?w=900",
        title: "Sports Day",
        text: "Participate in exciting sports activities."
    }
];

let currentSlide = 0;

function showSlide() {
    document.getElementById("slideImage").src = slides[currentSlide].image;
    document.getElementById("slideTitle").textContent = slides[currentSlide].title;
    document.getElementById("slideText").textContent = slides[currentSlide].text;
}

function nextSlide() {
    currentSlide++;

    if (currentSlide >= slides.length) {
        currentSlide = 0;
    }

    showSlide();
}

function prevSlide() {
    currentSlide--;

    if (currentSlide < 0) {
        currentSlide = slides.length - 1;
    }

    showSlide();
}

function toggleTheme() {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
        document.getElementById("themeBtn").textContent = "☀️";
    } else {
        localStorage.setItem("theme", "light");
        document.getElementById("themeBtn").textContent = "🌙";
    }
}

window.onload = function() {
    const theme = localStorage.getItem("theme");

    if (theme === "dark") {
        document.body.classList.add("dark");
        document.getElementById("themeBtn").textContent = "☀️";
    }
};