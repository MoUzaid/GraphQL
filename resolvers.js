let todos = [ 
    {id:"1",title:"Learn GraphQL",completed:false}
];

const resolvers = {
    Query:{
        getTodos:()=>todos,
        getTodo:(_,{id})=>{
            return todos,find(todo=>todo.id===id);
        }
    },
    Mutation:{
        addTodo:(_,{title})=>{
            const newTodo = {
                id: Date.now().toString(),
                title,
                completed:false,
            };
            todos.push(newTodo);
            return newTodo;
        },
        updateTodo: (_, { id, title, completed }) => {
      const todo = todos.find(t => t.id === id);

      if (!todo) throw new Error("Todo not found");

      if (title !== undefined) todo.title = title;
      if (completed !== undefined) todo.completed = completed;

      return todo;
    },

    deleteTodo: (_, { id }) => {
      todos = todos.filter(todo => todo.id !== id);
      return "Deleted successfully";
    }
    }
}

module.exports = {resolvers}