const sidebar = document.querySelector('.sidebar');
const openBtn = document.querySelector('#open-btn');
const openBtnIcon = document.querySelector('#open-btn-icon');

openBtn.addEventListener('click', () => {
    sidebar.classList.toggle('expanded');

    if (sidebar.classList.contains('expanded')) {
        openBtnIcon.classList.replace('fa-angles-right', 'fa-angles-left');
    } else {
        openBtnIcon.classList.replace('fa-angles-left', 'fa-angles-right');
    }
});