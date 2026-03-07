function updateClock() {
    const now = new Date();
    document.getElementById('clock').innerText = now.toLocaleTimeString();
    
    const hour = now.getHours();
    let greeting = 'Good Morning';
    if (hour >= 12 && hour < 18) greeting = 'Good Afternoon';
    if (hour >= 18) greeting = 'Good Evening';
    document.getElementById('greeting').innerText = greeting;
}

setInterval(updateClock, 1000);
updateClock();

document.getElementById('add-btn').addEventListener('click', () => {
    const input = document.getElementById('todo-input');
    const list = document.getElementById('todo-list');
    if (input.value) {
        const li = document.createElement('li');
        li.innerText = input.value;
        list.appendChild(li);
        input.value = '';
    }
});
