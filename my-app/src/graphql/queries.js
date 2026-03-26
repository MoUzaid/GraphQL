import { gql } from "@apollo/client";

export const GET_TODOS = gql`
  query {
    getTodos {
      id
      title
      completed
    }
  }
`;