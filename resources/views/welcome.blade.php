<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">

        <title>Todo-Project</title>

        <!-- Fonts -->
        <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700&display=swap" rel="stylesheet">

        <!-- Styles -->
        <style>
            body {
                font-family: 'Nunito', sans-serif;
            }
        </style>
        <script src="https://cdn.tailwindcss.com"></script>

        <script src="{{ asset('js/todo.js') }}"></script>
    </head>
    
    <body class="bg-gray-100 ">
           <section class="flex flex-col gap-2 items-center justify-center mb-4">
            <form id="form">

                <div class="flex items-center justify-start">
                    <input 
                        class="flex-1 border text-black rounded-lg mb-2 mt-1 text-center p-2"
                        type="text"
                        placeholder="Escribe una tarea"
                        name="title"
                        id="title">
                   <textarea id="description" name="description" rows="4" cols="50"
                   class="flex-1 border text-black rounded-lg mb-2 mt-1 text-center p-2"
                   >
                    </textarea>
            </div>
                <button type="button" class="bg-green-500 rounded-lg text-withe px-4 py-2 font-bold"
                onclick="createTask()"
                >
                agregar
            </button>
        </form>
        <div id="message-box">
        </div>

        <br>
        <div id="edit_card" class="card  hidden">
            <p>Editar Tarea</p>
            <form id="edit-form">
                <div class="flex">
                    <label >Titulo</label> 
                    <br>
                    <input 
                    class="flex-1 border text-black rounded-lg mb-2 mt-1 text-center p-2"
                    type="text"
                    placeholder="Titulo"
                    name="title"
                    id="edit-title"> <br>
                    <label >Descripción</label>
                        <textarea id="edit-desc"  rows="4" cols="50"
                        class="flex-1 border text-black rounded-lg mb-2 mt-1 text-center p-2"
                        name="description"
                   >
                </textarea>
                <br>
                <label for="">Status</label>
                <input 
                     class="flex-1 border text-black rounded-lg mb-2 mt-1 text-center p-2"
                     type="text"
                     placeholder="status"
                     name="status"
                     id="edit-status">

               

            </div>
            <button id="edit-task" type="button" class="bg-green-500 rounded-lg text-withe px-4 py-2 font-bold"
        onclick="updateTask()";
            >
            Guardar
        </button>
         <button type="button" class="bg-red-500 rounded-lg text-withe px-4 py-2 font-bold"
         onclick ="cerrarEdicion()">
            Cerrar
        </button>
    </form>
</div>
        </section>
            
            <div id="tasklist">
            </div>

        </div>
        </div>
    </body>
</html>
