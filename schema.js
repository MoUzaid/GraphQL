const typeDefs = `#graphql
type Todo {
id:ID!
title:String!
completed:Boolean!
}

type Query{
getTodos:[Todo]
getTodo(id:ID!):Todo
}

type Mutation{
addTodo(title:String!):Todo
updateTodo(id:ID!,title:String,completed:Boolean):Todo
deleteTodo(id:ID!):String
}
`;

module.exports = { typeDefs };
