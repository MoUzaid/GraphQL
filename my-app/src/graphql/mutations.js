import { gql } from "@apollo/client";

export const ADD_TODO = gql`
  mutation ($title: String!) {
    addTodo(title: $title) {
      id
      title
      completed
    }
  }
`;

export const DELETE_TODO = gql`
  mutation ($id: ID!) {
    deleteTodo(id: $id)
  }
`;

export const UPDATE_TODO = gql`
  mutation ($id: ID!, $completed: Boolean) {
    updateTodo(id: $id, completed: $completed) {
      id
      completed
    }
  }
`;