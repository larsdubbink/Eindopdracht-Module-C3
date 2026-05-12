let db_conn = require("./db_conn")

module.exports = function(app) {
    app.get("/bieren", (req, res) => {
        db_conn.query("SELECT * FROM bier", (err, results) => {
            if (err) throw err

            res.json(results)
        })
    })

    app.get("/bieren/:id", (req, res) => {
        const id = req.params.id
        db_conn.query("SELECT * FROM bier WHERE id = ?", [id], (err, results) => {
            if (err) throw err

            res.json(results[0])
        })
    })
}