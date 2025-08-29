const jsonServer = require("json-server");

const TodoServer = jsonServer.create();

const middleware = jsonServer.defaults();

const router = jsonServer.router("db.json");

TodoServer.use(middleware);
TodoServer.use(router);

const PORT = 4000 || process.env.PORT;

TodoServer.listen(PORT, () => {
  console.log(`Server Running Successfully at port number ${PORT}`);
});
