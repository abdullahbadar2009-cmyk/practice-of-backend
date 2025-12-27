const express = require('express')
const app = express()
const port = 3000

app.set('view engine', 'ejs');

app.get('/about', (req, res) => {
    let about = "abdullah"
    let skills=["HTML", "CSS", "JavaScript", "Backend JS"]
    let login=true
    res.render("index", { about ,skills,login
        
    })
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})
