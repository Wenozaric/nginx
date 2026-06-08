import express, { json } from 'express'

const app = express()

app.use(json())

app.get('/', (req, res) => {
    console.log('Запрос')
    return res.status(200).json({message: "Все хорошо"})
})

app.listen(6000, () => {
    console.log("Server running on port 6000")
})