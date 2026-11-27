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


app.listen(port, () => {
  console.log('Servern körs på http://localhost:3003');
});

