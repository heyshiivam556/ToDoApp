## **CRUD = Create, Read, Update, Delete — the four basic operations you implement for persistent data.**
How that maps to a to‑do webapp

Create: add a new task (e.g., "Buy milk") via a form.
Read: list all tasks or view a single task.
Update: edit task text or toggle complete/incomplete.
Delete: remove a task.
Common HTTP mapping

Create → POST /todos
Read → GET /todos, GET /todos/:id
Update → PUT/PATCH /todos/:id
Delete → DELETE /todos/:id

- go to cdn js for font awesome library 

## Git and Github
🧠 When pull is not needed
    If:
    You are the only one working on that repo
    And you haven’t made changes directly on GitHub 

## 🟦 What is e.target?
When you click anywhere inside the <ul> (the to-do list),
the browser creates an event object.

Inside that object:
e.target = the exact element you clicked on

Examples:
If you click the delete button → e.target is the <button class="delete">
If you click the trash icon inside the button → e.target is the <i> icon
If you click the text → e.target is the <span class="text">
If you click the checkbox → e.target is the <input type="checkbox">