document.addEventListener('DOMContentLoaded', function () {
    var passwordInput = document.getElementById('password');
    var toggleBtn = document.getElementById('togglePassword');
    if (toggleBtn && passwordInput) {
        toggleBtn.addEventListener('click', function () {
            var type = passwordInput.type === 'password' ? 'text' : 'password';
            passwordInput.type = type;
        });
    }

    var backBtn = document.getElementById('backBtn');
    if (backBtn) {
        backBtn.addEventListener('click', function () {
            window.history.back();
        });
    }

    var form = document.getElementById('signupForm');
    var emailInput = document.getElementById('email');
    var verifyModal = document.getElementById('verifyModal');
    var modalEmail = document.getElementById('modalEmail');
    var closeModalBtn = document.getElementById('closeModalBtn');
    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            if (modalEmail) {
                var mail = emailInput ? emailInput.value.trim() : '';
                modalEmail.textContent = mail || 'your email';
            }
            if (verifyModal) {
                verifyModal.removeAttribute('hidden');
            }
        });
    }

    if (closeModalBtn && verifyModal) {
        closeModalBtn.addEventListener('click', function () {
            verifyModal.setAttribute('hidden', '');
        });
        verifyModal.addEventListener('click', function (ev) {
            if (ev.target === verifyModal) {
                verifyModal.setAttribute('hidden', '');
            }
        });
        document.addEventListener('keydown', function (ev) {
            if (ev.key === 'Escape' && !verifyModal.hasAttribute('hidden')) {
                verifyModal.setAttribute('hidden', '');
            }
        });
    }

    var leftPanel = document.querySelector('.left-panel');
    var caption = document.getElementById('sliderCaption');
    var dots = document.querySelectorAll('.dot');
    var slides = [
  { image: 'Images/SlideLogin-1.jpg', text: 'Capturing Moments, <br>Creating Memories' },
  { image: 'Images/SlideLogin-2.jpg', text: 'Designing Experiences, <br>Inspiring Creativity' },
  { image: 'Images/Slide-Login-3.jpg', text: 'Turning Ideas <br>Into Reality' }
    ];
    var currentSlide = 0;

    function renderSlide(index) {
        if (leftPanel) {
            leftPanel.style.background = "url('" + slides[index].image + "') center/cover no-repeat";
        }
        if (caption) {
            caption.innerHTML = slides[index].text;
        }
        dots.forEach(function (d) { d.classList.remove('active'); });
        if (dots[index]) {
            dots[index].classList.add('active');
        }
        currentSlide = index;
    }

    renderSlide(0);

    dots.forEach(function (dot, i) {
        dot.addEventListener('click', function () { renderSlide(i); });
    });

    var prev = document.getElementById('prevSlide');
    var next = document.getElementById('nextSlide');
    if (prev) {
        prev.addEventListener('click', function () {
            var idx = (currentSlide - 1 + slides.length) % slides.length;
            renderSlide(idx);
        });
    }
    if (next) {
        next.addEventListener('click', function () {
            var idx = (currentSlide + 1) % slides.length;
            renderSlide(idx);
        });
    }

    setInterval(function () {
        var next = (currentSlide + 1) % slides.length;
        renderSlide(next);
    }, 6000);
});
