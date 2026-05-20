const express = require('express')

const app = express()

app.get('/', (req, res) => {
    res.send('Docker chal gaya bhai 🚀')
})

app.listen(3000, () => {
    console.log('Server running')
})