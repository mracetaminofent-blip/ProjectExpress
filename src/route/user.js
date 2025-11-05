import express from "express";

const route = express.Router();
// parametro
route.get("/", (req, res) => {
    res.send({
        message: "ok",
        status: 200,
        type: `get user ${req.params.id}`
    });
})

route.post("", (req, res) => {
    res.send({
        message: "ok",
        status: 200,
        type: `get user ${req.params.id}`
    });
})

export default route;