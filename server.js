const express = require('express')
const amqp = require('amqplib')
const client = require('./db')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const auth = require('./middlware')

const app = express()

app.use(express.json())

async function sendToQueue(data) {

    try {

        const connection = await amqp.connect('amqp://localhost')

        const channel = await connection.createChannel()

        const queue = 'email-queue'

        await channel.assertQueue(queue)

        channel.sendToQueue(
            queue,
            Buffer.from(JSON.stringify(data))
        )

        console.log('Message Sent To Queue 🚀')

    } catch (error) {

        console.log('RabbitMQ Error:', error)

    }
}

app.post('/register', async (req, res) => {

    const { name, email, password } = req.body

    const hashPassword = await bcrypt.hash(password, 10)

    // PostgreSQL save
    await client.query(
        'INSERT INTO users(name, email, password) VALUES($1, $2, $3)',
        [name, email, hashPassword]
    )

    console.log('User Saved In DB 🚀')

    // Queue
    await sendToQueue({ name, email })

    res.send('User Registered Successfully')
})

app.post('/login', async (req, res) => {
    const { password, email } = req.body
    const data = await client.query(`select id,password from users where email = $1`, [email])
    const isMatch = await bcrypt.compare(password, data.rows[0].password)
    console.log('isMatch::>', isMatch)
    if (isMatch) {
        const user = {
            email,
            user_id: data.rows[0].id
        }
        const token = jwt.sign(user, "mySecretKey", { expiresIn: "1h" })
        console.log('token', token)
        res.send(token)
    } else {
        return res.send("Invalid Password")
    }
})

app.get('/profile', auth, async (req, res) => {
    res.send(req.user)
})

app.listen(3000, () => {
    console.log('Server Running 🚀')
})