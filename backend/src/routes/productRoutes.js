const express = require("express");
const router = express.Router();
const ctrl = require("../controller/productController");

//Add Product Route

router.post("/", async (req, res) => {
    try {
        const product = await ctrl.createProduct(req.body);
        res.status(201).json(product);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

//Get All Product Route

router.get("/", async (req, res) => {
    try {
        const products = await ctrl.getProducts(req.query);
        res.json(products);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

//Get Product By Id Route

router.get("/:id", async (req, res) => {
    try {
        const p = await ctrl.getProductById(req.params.id);
        if (!p) return res.status(404).json({ error: "Not Found" });
        res.json(p);
    } catch (err) {
        res.status(400).json({ error: "Invalid Id" });
    }
});

//Update Product Route

router.put("/:id", async (req, res) => {
    try {
        const p = await ctrl.updateProduct(req.params.id, req.body);
        if (!p) return res.status(404).json({ error: "Not Found" });
        res.json(p);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

//Delete Product Route

router.delete("/:id", async (req, res) => {
    try {
        const p = await ctrl.deleteProduct(req.params.id);
        if (!p) return res.status(404).json("Not Found");
        res.status(204).send();
    } catch (err) {
        res.status(400).json({ error: "Invalid ID" });
    }
})

module.exports = router;