const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const { expressMiddleware } = require("@as-integrations/express5");
const { ApolloServer } = require("@apollo/server");

const { typeDefs } = require("./schema.js");
const { resolvers } = require("./resolvers.js");

const app = express();

async function startServer() {
    const server = new ApolloServer({
        typeDefs,
        resolvers,
    });

    await server.start();

    app.use(cors());
    app.use(bodyParser.json());

    app.use("/graphql", expressMiddleware(server));

    app.listen(4000, () => {
        console.log("Server running at http://localhost:4000/graphql");
    });
}

startServer();