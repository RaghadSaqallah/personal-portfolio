let btn = document.querySelector('.menu-open');
let menu = document.querySelector('.mobile-menu');
let menuList = document.querySelector('.mobile-menu ul');

btn.onclick = () => {
    menu.classList.remove('opacity-0', 'invisible');
    menuList.classList.remove('-translate-x-full');
}

menu.onclick = () => {
    menu.classList.add('opacity-0', 'invisible');
    menuList.classList.add('-translate-x-full');
}

menuList.onclick = e => {
    e.stopPropagation();
}