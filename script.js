// Document.addEventListener('DOMContentLoaded',()=>{



let textArea = document.querySelector('#text-area')
let addBtn = document.querySelector('#add-btn')
let toDoList = document.querySelector('.to-do-list')
let taskBeingEdited = null
//getting the tasks into variable
// addBtn.addEventListener('click',()=>{
//     let inputText = textArea.value;
//     console.log(inputText);
// })

const addTask = (event)=>{

    const taskText = textArea.value.trim()
    console.log(taskText); 

    if(taskText === ''){
         return;
    }

    if (taskBeingEdited !== null) {
        //update existing task instead of creating new
        let span = taskBeingEdited.querySelector('.text')
        span.textContent = textArea.value.trim();

        taskBeingEdited = null
        textArea.value = ''
        return;
    }

    const li = document.createElement('li')
    li.innerHTML = `
            <input type="checkbox" class="task-checkbox"  />
            <span class="text">${taskText}</span>
            <div class="tsk-btns">
            <button class="edit"><i class="fa-solid fa-pencil"></i></button>
            <button class="delete"><i class="fa-solid fa-trash"></i></button>
            </div>
            `
    // li.textContent = taskText
    toDoList.appendChild(li)
    textArea.value = ''

   


}


// Add button
addBtn.addEventListener('click',addTask)
textArea.addEventListener('keypress',(e)=>{
    if (e.key === 'Enter') {
        addTask(e)
    }


})
toDoList.addEventListener('click',(e)=>{
    //delete button 
    if(e.target.closest('.delete')){
        e.target.closest('li').remove()
    }

    //edit button
    if (e.target.closest('.edit')) {
        let li = e.target.closest('li')
        let span = li.querySelector('.text')

        textArea.value = span.textContent;
        taskBeingEdited = li
    }
})
    
