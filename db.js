const { Client } = require('pg')

const client = new Client({
    host: 'localhost',
    port: 5433,
    user: 'postgres',
    password: 'lalacompany',
    database: 'testdb'
})

client.connect()
    .then(() => {
        console.log('PostgreSQL Connected 🚀')
    })
    .catch((err) => {
        console.log('DB Error:', err)
    })

module.exports = client