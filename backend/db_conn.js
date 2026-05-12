const mysql2 = require("mysql2")

let conn = mysql2.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "bier"
})

conn.connect(function(err) {
    if (err) throw err
    console.log("Connection succesful")
})

module.exports = conn