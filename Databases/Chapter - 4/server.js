/* Chapter - 10: Advanced Logic and Conditions */

/* Lesson 10: What to Learn Next */


/* Lesson 9: Section 3 Recap */


/* Lesson 8: CASE challenges */


/* Lesson 7: CASE in UPDATE */
import { PGlite } from '@electric-sql/pglite';
import fs from 'fs';

(async () => {
    const db =  new PGlite();

    // Set up the DB Files
    const createTables = fs.readFileSync('sql/create-tables.sql', 'utf8');
    const insertCarsData = fs.readFileSync('sql/insert-cars-data.sql', 'utf8');
    await db.exec(createTables)
    await db.exec(insertCarsData)

    // Run the changes made in the DM section
    const crudOperations = fs.readFileSync('sql/crud-operations.sql', 'utf8')
    await db.exec(crudOperations)

    // Populate our new tables
    const populateTables = fs.readFileSync('sql/populate-tables.sql', 'utf8')
    await db.exec(populateTables)

    // Alter the existing table
    const alterTable = fs.readFileSync('sql/alter-table.sql', 'utf8')
    await db.exec(alterTable)

    // Insert new data to the tables
    const insertNewData = fs.readFileSync("sql/insert-new-data.sql", 'utf8')
    await db.exec(insertNewData)

    // Update for CASE section
    // const caseUpdate = fs.readFileSync('sql/case-update.sql', 'utf-8')
    // await db.exec(caseUpdate)

    // Load the query file
    const query = fs.readFileSync("query.sql",'utf8')
    

    // Run the query from the query file
    const response = await db.query(query)

    console.clear()
    console.table(response.rows)
}) ();


/* Lesson 6: CASE in WHERE */


/* Lesson 5: CASE in SELECT */


/* Lesson 4: EXISTS */


/* Lesson 3: ALL */


/* Lesson 2: ANY */
/* 
import { PGlite } from '@electric-sql/pglite';
import fs from 'fs';

(async () => {
    const db =  new PGlite();

    // Set up the DB Files
    const createTables = fs.readFileSync('sql/create-tables.sql', 'utf8');
    const insertCarsData = fs.readFileSync('sql/insert-cars-data.sql', 'utf8');
    await db.exec(createTables)
    await db.exec(insertCarsData)

    // Run the changes made in the DM section
    const crudOperations = fs.readFileSync('sql/crud-operations.sql', 'utf8')
    await db.exec(crudOperations)

    // Populate our new tables
    const populateTables = fs.readFileSync('sql/populate-tables.sql', 'utf8')
    await db.exec(populateTables)

    // Alter the existing table
    const alterTable = fs.readFileSync('sql/alter-table.sql', 'utf8')
    await db.exec(alterTable)

    // Insert new data to the tables
    const insertNewData = fs.readFileSync("sql/insert-new-data.sql", 'utf8')
    await db.exec(insertNewData)

    // Load the query file
    const query = fs.readFileSync("query.sql",'utf8')

    // Run the query from the query file
    const response = await db.query(query)

    console.clear()
    console.table(response.rows)
}) ();
 */
/* Lesson 1: Introduction to Advanced SQL Logic & Conditions */
/* 
Curriculum Overview

We will learn:
    1. ANY
    2. ALL
    3. EXISTS
    4. CASE

    ... and more challenges!

*/
/* 
import lessonGenerator from "../../Aside/index.js"

const chapterName = "Advanced Logic and Conditions"
const chapterNum = 10

const lesson = [
    "Introduction to Advanced SQL Logic & Conditions",
    "ANY",
    "ALL",
    "EXISTS",
    "CASE in SELECT",
    "CASE in WHERE",
    "CASE in UPDATE",
    "CASE challenges",
    "Section 3 Recap",
    "What to Learn Next"
]

lessonGenerator(chapterName, lesson, chapterNum)
 */