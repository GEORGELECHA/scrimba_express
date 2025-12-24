import sqlite3 from 'sqlite3'
import { open } from 'sqlite'
import path from "node:path";


async function createTable () {
    // open the database
    const db = await open({
        filename: path.join('database.db'),
        driver: sqlite3.Database
    })

    await db.exec(`
        CREATE TABLE IF NOT EXISTS aliens (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            location TEXT NOT NULL,
            details TEXT NOT NULL,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `)

    await db.close()
    console.log("Table 'aliens' created or already exists.")
    
}

createTable()