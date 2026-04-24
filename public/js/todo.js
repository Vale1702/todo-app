const API_URL_BASE= "http://todo-project.test/api/Task"

function createTaskCard(task) {
    const card = document.createElement("div");
    card.className = "bg-white shadow-md rounded-lg p-4 mb-3";

    const title = document.createElement("h3");
    title.className = "text-lg font-bold";
    title.textContent = task.title;

    const status = document.createElement("p");
    status.className = "text-sm text-gray-500";
    status.textContent = task.status;

    const description = document.createElement("p");
    description.className = "text-sm text-gray-500";
    description.textContent = task.description;

    const button = document.createElement("button");
    button.textContent="Editar"
    button.className="bg-blue-700 rounded-lg p-2 mb-2 text-white "
    button.dataset.taskId=task.id
    button.setAttribute("onclick", "editTasks(this)")
    
    const buttonEliminar = document.createElement("button");
    buttonEliminar.textContent="Eliminar"
    buttonEliminar.className="bg-red-700 rounded-lg p-2 mb-2 text-white"
    buttonEliminar.dataset.taskId=task.id
    buttonEliminar.setAttribute("onclick", "deleteTask(this)")
    
    const buttonActualizar = document.createElement("button");
    buttonActualizar.textContent="Actualizar"
    buttonActualizar.className="bg-green-700 rounded-lg p-2 mb-2 text-white"
    buttonActualizar.dataset.taskId=task.id


    card.appendChild(title);
    card.appendChild(status);
    card.appendChild(description);
    card.appendChild(button);
    card.appendChild(buttonEliminar);
    card.appendChild(buttonActualizar);



    return card;
}

async function loadTasks() {
    const res = await fetch(API_URL_BASE, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
        },
    });
    const data = await res.json();

    if (res.status !== 200) {
        spanError.innerHTML = `Hubo un error: ${res.status} ${data.message}`;
    } else {
        const section = document.getElementById('tasklist');
        section.innerHTML = '';

        data.forEach(tasks => {
            const card = createTaskCard(tasks); 
            section.appendChild(card);
        });
    }
    console.log('Favoritos', data);
}

async function  editTasks(element) {
        const id = element.dataset.taskId;

    const res = await fetch(API_URL_BASE+"/"+id, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
        },
    });
    const data = await res.json();

    if (res.status !== 200) {
        spanError.innerHTML = `Hubo un error: ${res.status} ${data.message}`;
    } else {
        const editar = document.getElementById("edit_card");
        const title = document.getElementById("edit-title");
        const description = document.getElementById("edit-desc");
        const status = document.getElementById("edit-status");
        const button = document.getElementById("edit-task");
        button.dataset.taskId=id
        button.setAttribute("onclick", "updateTask(this)")
         editar.className="card";
         title.value=data.title;
         description.value=data.description;
         status.value=data.status;
         
    }
    console.log('Favoritos', data);
}

function showMessage(message, type){
    const messageBox = document.getElementById('message-box');
    messageBox.textContent= message;
    
    if(type === 'success'){
        messageBox.style.color='#4CAF50'
    }   else if (type === 'error'){
        messageBox.style.color='#ff6961'
    }
        messageBox.style.display= 'block';
        
        setTimeout(()=> {
        messageBox.style.display = 'none'
    }, 3000)
}



async function createTask() {

    const form = document.getElementById('form'); 
    const formData = new FormData(form); 
    
    try {

        const res = await fetch(API_URL_BASE, {
            method: 'POST',
            body: formData, 
        });

        const data = await res.json();

        if (res.status !== 200) {
            console.error("Error al subir: ", res.status, data.message);

        } else {
            showMessage("Tarea creada exitosamente", "success");
            loadTasks();
        }
    } catch (error) {
        console.error("Error de red:", error);
    }
}


async function deleteTask(element) {
    
    const id = element.dataset.taskId;
    const res = await fetch (API_URL_BASE+ "/" +id, {
        method: 'DELETE',
    });
    const data = await res.json();
    if (res.status !== 200) {
        spanError.innerHTML = "Hubo un error: " + res.status + (data.message ? data.message : data);
    } else {
        showMessage("Tarea fue eliminada", "error");
        loadTasks();
    }
}

 function cerrarEdicion() {
        const editar = document.getElementById("edit_card");
        editar.className="hidden"
}

async function updateTask(element) {
const id = element.dataset.taskId;
    const form = document.getElementById('edit-form'); 
    const formData = new FormData(form); 
    const datos = Object.fromEntries(formData.entries());
    try {

        const res = await fetch(API_URL_BASE+"/"+ id, {
            method: 'PUT',
                headers: {
        "Content-Type": "application/json"
    },
            body: JSON.stringify(datos),
        });

        const data = await res.json();

        if (res.status !== 200) {
            console.error("Error al subir: ", res.status, data.message);

        } else {
            showMessage("Tarea editada exitosamente", "success");
            loadTasks();
            cerrarEdicion();

        }
    } catch (error) {
        console.error("Error de red:", error);
    }
}

loadTasks();