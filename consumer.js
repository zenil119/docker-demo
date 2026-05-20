const amqp = require('amqplib')

async function receiveMessage() {

    const connection = await amqp.connect('amqp://localhost')

    const channel = await connection.createChannel()

    const queue = 'email-queue'

    await channel.assertQueue(queue)

    console.log('Waiting for messages...')

    channel.consume(queue, (message) => {

        const data = JSON.parse(
            message.content.toString()
        )

        console.log(
            `Welcome Email Sent To ${data.email}`
        )

    }, {
        noAck: true
    })
}

receiveMessage()