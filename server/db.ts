import { DatabaseSync } from 'node:sqlite'

export const db = new DatabaseSync('roulette.db')

db.exec(`
    CREATE TABLE IF NOT EXISTS characters (
        id          INTEGER PRIMARY KEY,
        name        TEXT    NOT NULL,
        image       TEXT    NOT NULL,
        side        TEXT    NOT NULL,
        is_excluded INTEGER NOT NULL DEFAULT 0
        );
        
        CREATE TABLE IF NOT EXISTS settings (
            id                 INTEGER PRIMARY KEY,
            exclude_after_spin INTEGER NOT NULL DEFAULT 1
        );
    `)

    const row = db.prepare('SELECT COUNT(*) AS count FROM characters').get() as { count: number }

    if (row.count === 0) {
        const insert = db.prepare('INSERT INTO characters (id, name, image, side) VALUES (?, ?, ?, ?)')
        for (let i =1; i <= 12; i++) {
            insert.run(i, `キャラ${i}`, '', 'survivor')
        }
        db.exec('INSERT INTO settings (id, exclude_after_spin) VALUES (1, 1)')
    }