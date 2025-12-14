
import * as z from "zod"; 
 

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

interface TaskState {
  todos: Todo[];
  length: number;
  completed: number;
  pending: number;
}

export type TaskAction =
  | { type: 'ADD_TODO'; payload: string }
  | { type: 'TOGGLE_TODO'; payload: number }
  | { type: 'DELETE_TODO'; payload: number };

const TodoSchema = z.object({
  id: z.number(),
  text: z.string(),
  completed: z.boolean(),
});

const TaskStateScheme = z.object({
  todos: z.array(TodoSchema),
  length: z.number(),
  completed: z.number(),
  pending: z.number(),
});

export const getTasksInitialState = (): TaskState => {
  const localStorageState = localStorage.getItem('tasks-state');

  if (!localStorageState) {
    return {
      todos: [],
      completed: 0,
      pending: 0,
      length: 0,
    };
  }

  // Validar mediante Zod
  const result = TaskStateScheme.safeParse(JSON.parse(localStorageState));

  if (result.error) {
    console.log(result.error);
    return {
      todos: [],
      completed: 0,
      pending: 0,
      length: 0,
    };
  }

  // ! Cuidado, porque el objeto puede haber sido manipulado
  return result.data;
};
export const taskReducer = (state:TaskState,action:TaskAction):TaskState=>{

  switch (action.type) {
    case "ADD_TODO":{
      const newTodo : Todo={
        id: Date.now(),
        text: action.payload,
        completed:false
      }
      return {
          ...state, // spread de las properties
          todos:[...state.todos,newTodo],// todos actuales  + new todo
          length: state.todos.length + 1,
          pending: state.pending + 1,
      };
    }
     case "TOGGLE_TODO":{
      const changeCompleted = state.todos.map( todo => {
        if(todo.id == action.payload){
          return {...todo,completed:!todo.completed}
        }
        return todo;
      })
      return {
        ...state,
        completed : changeCompleted.filter(todo => todo.completed === true).length,
        pending : changeCompleted.filter(todo => !todo.completed).length,
      }
     }
      return state;
     case "DELETE_TODO":{
      const updatedTodos = state.todos.filter( todo => todo.id !== action.payload);
      return {
        ...state,
        todos: updatedTodos,
        length: updatedTodos.length,
        completed : updatedTodos.filter(todo => todo.completed === true).length,
        pending : updatedTodos.filter(todo => !todo.completed).length,
      }
     }
      
    default:
      return state;
  
  }
  
  return state;
}