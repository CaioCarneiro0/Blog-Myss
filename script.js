var button = document.getElementById("btn")

button.addEventListener('click', function(){
    var containerblog = document.querySelector('.container-blog');
    containerblog.classList.toggle('active');

    if (containerblog.classList.contains('active')) {
        return button.textContent = 'Ler Menos';
    }
    button.textContent = 'Ler Mais';

});