import express from 'express'

import 'dotenv/config.js'
import morganMiddleware from '#utils/morgan.utils.js'
import authRoute from '#routes/auth.route.js'
import { usersTable } from '#src/db/schema.db.js'
import { db } from '#config/neondb.js'

const app = express()

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.use(morganMiddleware)

app.get('/', (_, res) => {
  res.send('Hello World! 112')
})

app.post("/ip/block", (_, res) => {
    res.status(200);
    return res.json({
        status: 100,
        status_desc: "success"
    })
});

app.post("/ip/release", (_, res) => {
    res.status(200);
    return res.json({
        status: 100,
        status_desc: "success"
    })
});


app.get('/users', async (req, res) => {
  const result = await db.select().from(usersTable)
  console.log(result)
  res.send('Hello World!')
})

app.use('/api/auth', authRoute)

export default app
