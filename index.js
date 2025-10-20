import express from "express"
import userRoutes from "./src/routes/users.routes.js"
const app = express();
const PORT = 3000;
app.use(express.json());

app.use('users', userRoutes)

app.get("/", (req, res) => {
  res.send("API Rest ful");
});
app.use((req, res)=>{
res.status(404).send("pagina inexistente")
});

app.listen(PORT, () => {
  console.log(`servidor de piola en http://localhost:${PORT}`);
});