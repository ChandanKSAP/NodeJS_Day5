const express = require('express');
require('./db/db'); // MongoDB connection
const cors = require('cors');
const Category = require('./Category');

const app = express();
const port = 4200;

app.use(cors());
app.use(express.json());

// 1. GET ALL CATEGORIES
app.get('/categories', (req, res) => {
    Category.find()
        .then(categories => res.json(categories))
        .catch(err => res.status(500).send(err));
});

// 2. GET SPECIFIC CATEGORY BY ID
app.get('/category/:id', (req, res) => {
    Category.findById(req.params.id)
        .then(category => {
            if (category) res.json(category);
            else res.status(404).send("Category not found");
        })
        .catch(err => res.status(500).send(err));
});

// 3. POST – ADD NEW CATEGORY
app.post('/category', (req, res) => {
    const newCategory = new Category({ categoryName: req.body.categoryName });
    newCategory.save()
        .then(() => res.send("Category added successfully"))
        .catch(err => res.status(500).send(err));
});

// 4. PUT – UPDATE CATEGORY
app.put('/category/:id', (req, res) => {
    Category.findByIdAndUpdate(req.params.id, { categoryName: req.body.categoryName }, { new: true })
        .then(category => {
            if (category) res.send("Category updated successfully");
            else res.status(404).send("Category not found");
        })
        .catch(err => res.status(500).send(err));
});

// 5. DELETE CATEGORY
app.delete('/category/:id', (req, res) => {
    Category.findByIdAndDelete(req.params.id)
        .then(category => {
            if (category) res.send("Category deleted successfully");
            else res.status(404).send("Category not found");
        })
        .catch(err => res.status(500).send(err));
});

app.listen(port, () => {
    console.log(`Categories API running on http://localhost:${port}`);
});
