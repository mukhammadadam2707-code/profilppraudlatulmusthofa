/*!
* Start Bootstrap - Business Casual v7.0.9 (https://startbootstrap.com/theme/business-casual)
* Copyright 2013-2023 Start Bootstrap
* Licensed under MIT (https://github.com/StartBootstrap/startbootstrap-business-casual/blob/master/LICENSE)
*/
// Highlights current date on contact page
const animatedElements = document.querySelectorAll('img, h1, h2, h3, p, li, .btn, .nav-link, .navbar-brand');

if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    animatedElements.forEach(element => {
        element.classList.add('scroll-reveal');
        revealObserver.observe(element);
    });
}

window.addEventListener('DOMContentLoaded', event => {
    const listHoursArray = document.body.querySelectorAll('.list-hours li');
    const todayHoursItem = listHoursArray[new Date().getDay()];

    if (todayHoursItem) {
        todayHoursItem.classList.add('today');
    }
})
