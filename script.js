const inputText = document.querySelector('.inpText');
const list = document.querySelector('.list');

function todoList() {
    let valueInput = inputText.value.trim();
    
    if(inputText.value === '') {
        return;
    };

    const items = document.querySelectorAll('.list .text');
    for(let item of items) {
        if(item.textContent.includes(valueInput)) {
            alert('Такая задача уже есть!');
            inputText.value = '';
            return;
        };
    };

    const li = document.createElement('li');
    li.className = 'liList';
    li.addEventListener('click', (e) => {
        spanText.classList.toggle('done');
        li.classList.toggle('active');
    });

    const spanText = document.createElement('span');
    spanText.className = 'text';
    spanText.textContent = valueInput;

    const btnDel = document.createElement('button');
    btnDel.className = 'btnDel';
    btnDel.textContent = 'X';
    btnDel.onclick = () => li.remove();

    li.appendChild(spanText);
    li.appendChild(btnDel);
    list.appendChild(li);

    inputText.value = '';
    
};

//Купить хлеб!

//Чистить зубы
