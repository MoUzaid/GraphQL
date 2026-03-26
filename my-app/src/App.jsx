import { useState } from 'react'
import { useQuery, useMutation } from "@apollo/client";
import { GET_TODOS } from "./graphql/queries";
import { ADD_TODO, DELETE_TODO, UPDATE_TODO } from "./graphql/mutations";

function App() {
  const [title, setTitle] = useState("")


const {data,loading,refetch} = useQuery(GET_TODOS);
console.log(data);
const [addTodo] = useMutation(ADD_TODO);
const [deleteTodo] = useMutation(DELETE_TODO);
const [updateTodo] = useMutation(UPDATE_TODO);

 if (loading) return <h2>Loading...</h2>;

 const handleAdd = async()=>{
  if(!title) return;

  await addTodo({variables:{title}});
  setTitle("");
  refetch();
 }

 const handleDelete = async(id)=>{
  await deleteTodo({variables:{id}});
  refetch();
 }

 const toggleComplete = async(id,completed)=>{
  await updateTodo({variables:{id,completed:!completed}});
  refetch();
 }
  return (
    <div>
    <h1>Create Todo:</h1>
  <input 
  value={title}
  onChange={(e)=>setTitle(e.target.value)}
  placeholder='Enter Todo'
  />
<button onClick={handleAdd}>Add</button>

    <h1>All Todos</h1>
      {
        data.getTodos.map((todo)=>
          <div key={todo.id} style={{marginBottom: '10px', padding: '10px', border: '1px solid #ccc'}}>
            <input 
              type="checkbox" 
              checked={todo.completed}
              onChange={()=>toggleComplete(todo.id,todo.completed)}
            />
            <p style={{textDecoration: todo.completed ? 'line-through' : 'none', display: 'inline', marginLeft: '10px'}}>{todo.title}</p>
            <button onClick={()=>handleDelete(todo.id)}>Delete</button>
          </div>
        )
      }
    </div>
  )
}

export default App
