const form = document.getElementById('todoForm')
const input = document.getElementById('todoInput')
const list = document.getElementById('todoList')

form.addEventListener('submit', function(e){
    e.preventDefault()
    
    const task = input.value.trime()  
    if(task === '') return
    const li = document.createElement('li')
    li.textContent = task
})