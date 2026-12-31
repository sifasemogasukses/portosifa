const menu = document.querySelector('#menu-icon');
const navbar = document.querySelector('.navbar');

menu.onclick = () => {
    menu.classList.toggle('ph-list');
    menu.classList.toggle('ph-x');
    navbar.classList.toggle('active');
};

navbar.onclick = () => {
    menu.classList.add('ph-list');
    menu.classList.remove('ph-x');
    navbar.classList.remove('active');
};

new Typed('.multiple-text', {
    strings: ['an Undergraduate Student', 'a Web Designer'],
    typeSpeed: 100,
    backSpeed: 60,
    loop: true,
    showCursor: false,
});

const form = document.querySelector('#contact-form');
const formStatus = document.querySelector('#form-status');

form.onsubmit = (event) => {
    event.preventDefault();
    const fields = [...form.querySelectorAll('input:not([type="submit"]), textarea')];

    if (fields.some((field) => field.value.trim() === '')) {
        formStatus.className = 'error';
        formStatus.textContent = 'Please fill in all fields.';
    } else if (!form.elements.email.validity.valid) {
        formStatus.className = 'error';
        formStatus.textContent = 'Please enter a valid email address.';
    } else if (isNaN(form.elements.phone.value)) {
        formStatus.className = 'error';
        formStatus.textContent = 'Phone number must contain numbers only.';
    } else {
        formStatus.className = 'success';
        formStatus.textContent = 'Thank you! Your message has been sent.';
        form.reset();
    }
};