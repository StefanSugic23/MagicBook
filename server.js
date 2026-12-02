import express from 'express';
import pool from './db.js';

const app = express();
const port = 3003;

app.use(express.static('public'));
app.use(express.json());

app.get('/api/hello', (req, res) => {
  res.json({ message: 'Hej från servern!' });
});

app.get('/api/books', async(req, res) => {
    try {
        const response = await pool.query(`
            SELECT * FROM books`);
            res.json(response.rows)

    }
    catch(error){
        console.log(error.message)
        res.status(500).json({error: 'Something is wrong'})

    }
})

app.get('/api/loans', async(req, res) => {
  try{
    const response = await pool.query(`
      SELECT m.name, b.title ,  TO_CHAR(l.return_date, 'YYYY-MM-DD') AS return_date  FROM members m 
      JOIN loans l 
      ON m.id = l.members_id 
      JOIN books b 
      ON b.id = l.books_id `);
      res.json(response.rows)
  }
  catch(error){
    console.log(error.message)
    res.status(500).json({error: 'Something is wrong'})
  }
})

app.post('/api/addbooks/', async(req, res) => {
  try{
  const response = await pool.query(`
    INSERT INTO books(title, category, author, pages)
    VALUES ($1, $2, $3, $4)
    RETURNING *` , [req.body.title, req.body.category, req.body.author, req.body.pages])
res.status(201).json(response.rows[0])}
catch (error){
  console.log(error.message)
    res.status(400).json({error: "Kunde inte lägga till book"});


}

})

app.delete('/api/books/:id', async(req, res) => {
  try{
    const result = await pool.query(
      `DELETE FROM books
      WHERE id = $1
      RETURNING *
      `, [req.params.id]
    )
    if(result.rows.length === 0){
      return res.status(404).json({error:"Boken finns inte"})
    }
    res.json(result.rows[0])
  } catch(error){
    console.log(error.message)
    res.status(400).json({error: "Kunde inte lägga boken"})
  }
})



app.listen(port, () => {
  console.log('Servern körs på http://localhost:3003');
});

