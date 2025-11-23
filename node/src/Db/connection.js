import dotenv from 'dotenv'
import mongoose from 'mongoose'

dotenv.config()

const dbPort = process.env.DB_PORT
const dbUser = process.env.DB_USER
const dbPass = process.env.DB_PASS
const dbName = process.env.DB_name
const dbData = process.env.DB_DATA

mongoose.connect(`${dbPort}://${dbUser}:${dbPass}@${dbName}/${dbData}`)
    .then(() => {
        console.log('database successfully conected....');
    })
    .catch((error) => {
        console.log('database error :', error)
    })