import express from "express";
import dotenv from "dotenv";

dotenv.config({
  path: "./.env",
});

const app = express();
const port = process.env.PORT || 3000;

// accepts json data
app.use(express.json());

let fruits = [];
let nextId = 1;

app.post("/fruit", (req, res) => {
  // req.body.name
  const { name, price } = req.body;
  const fruit_ = {
    id: nextId++,
    name: name,
    price: price,
  };
  fruits.push(fruit_);

  return res.status(200).json(fruit_);
});

// return a specific fruit
app.get("/fruit/:id", (req, res) => {
  const id = Number(req.params.id);

  for (let fruit of fruits) {
    if (fruit.id === id) {
      return res.status(200).json(fruit);
    }
  }

  return res.status(404).send("No such fruit found");
});

// return all fruits
app.get("/fruit", (req, res) => {
  return res.status(200).json(fruits);
});

// update a fruit
app.put("/fruit/:id", (req, res) => {
  const id = Number(req.params.id);
  const { name, price } = req.body;

  for (let fruit of fruits) {
    if (fruit.id === id) {
      if (name) {
        fruit.name = name;
      }

      if (price) {
        fruit.price = price;
      }

      return res.status(200).json(fruit);
    }
  }

  return res.status(404).send("No such fruit found");
});

app.delete("/fruits/:id", (req, res) => {
  const id = Number(req.params.id);

  const index = fruits.findIndex((fruit) => fruit.id === id);

  if (index === -1) {
    return res.status(404).send("No such fruit found");
  }

  fruits.splice(index, 1);

  return res.status(200).send("Fruit deleted successfully");
});

app.listen(port, () => {
  console.log(`The app is listening on port ${port}...`);
});
