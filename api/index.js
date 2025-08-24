const addonInterface = require("../index");

export default function handler(req, res) {
    res.setHeader("Content-Type", "application/json");
    addonInterface(req, res);
}