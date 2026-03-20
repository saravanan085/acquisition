import { sql } from 'drizzle-orm'

import { db } from '#config/neondb.js'
import { usersTable } from '#src/db/schema.db.js'
import logger from '#utils/winston.utils.js'

export const signIn = async (req, res) => {
  try {
    const { email, password } = req.body
    const isExist = await db
      .select({
        id: usersTable.id,
        name: usersTable.name,
        email: usersTable.email
      })
      .from(usersTable)
      .where(sql`email = ${email} AND password = ${password}`)
    if (isExist.length == 0) {
      return res.status(400).send('User not found')
    }
    res.send(isExist)
  } catch (error) {
    console.log(error)
    logger.error(error.message)
    res.status(400).send(error)
  }
}

export const signUp = async (req, res) => {
  const { name, email, password } = req.body
  console.log(name, email, password)
  const isExist = await db
    .select()
    .from(usersTable)
    .where(sql`email = ${email} AND password = ${password}`)
  if (isExist.length > 0) {
    return res.status(400).send('User already exist')
  }
  const result = await db.insert(usersTable).values({ name, email, password })
  if (result.rowCount == 0) {
    return res.status(400).send('User not created')
  }
  res.send('User created')
}
