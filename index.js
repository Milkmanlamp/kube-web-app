import { Elysia } from "elysia";
import { html } from "@elysiajs/html";
import renderPage from "./view.js";
import { addUser, getUsers } from "./model.js";
const app = new Elysia()
  .use(html())
  .get("/", () => {
    const users = getUsers(); 
    return renderPage(users); 
})
.post("/add", ({ body, redirect }) => {
  addUser(body.firstName, body.lastName);
  return redirect("/"); 
})


  .listen(3000);
console.log("running server");
