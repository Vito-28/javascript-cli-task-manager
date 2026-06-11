# Node.js CLI Task Manager

A command-line task manager developed with Node.js.

## Features

- Add tasks
- List tasks
- Complete tasks
- Delete tasks
- Update tasks
- Search tasks
- Pending tasks
- Completed tasks
- Statistics

## Technologies

- JavaScript (ES Modules)
- Node.js
- Async/Await
- fs/promises
- Repository Pattern
- Service Layer
- Custom Error Classes

## Commands

### Add a task:

```bash
node app.js add "Study Node.js"
```

### List tasks:

```bash
node app.js list
```

### Complete task:

```bash
node app.js complete 1
```

### Delete task:

```bash
node app.js delete 1
```

### Update task:

```bash
node app.js update 1 "New title"
```

### Search task:

```bash
node app.js search node
```

### Show statistics:

```bash
node app.js stats
```

---

## Concepts Practiced

This project was developed to practice backend-oriented JavaScript concepts:

* ES Modules (import/export)
* Async/Await
* Error Handling
* Custom Error Classes
* File Persistence with fs/promises
* Repository Pattern
* Service Layer
* Validation Layer
* Array Methods (find, filter, reduce)
* Separation of Concerns
* Command Line Interface (CLI)
