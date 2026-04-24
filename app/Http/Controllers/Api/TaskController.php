<?php

namespace App\Http\Controllers\Api;
use App\Models\Task;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class TaskController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
        $tasks=Task::all();
        return $tasks->toJson(JSON_PRETTY_PRINT);
    }

    /** 
     * Store a newly created resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\Response
     */
    public function store(Request $request)
    {
        $task= new Task();
        $task->title=$request->title;
        $task->status="pending";
        $task->description=$request->description;
        $task->save();

        return response()->json([
    'message' => 'Operación exitosa',
    'data' => $task
], 200);
    }

    /**
     * Display the specified resource.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function show($id)
    {
        $task=Task::find($id);
        return $task->toJson(JSON_PRETTY_PRINT);

    }

    /**
     * Update the specified resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function update(Request $request, $id)
    {
       $task=Task::find($id);
       $task->update($request->only(['title', 'description','status']));
        return response()->json([
        'message' => 'Operación exitosa',
        'data' => $task
        ], 200);
    
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function destroy($id)
    {
        $task=Task::find($id);
        $task->delete();

        return response()->json([
        'message' => 'Operación exitosa',
        'data' => $task
        ], 200);
    }
}
