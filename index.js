const express = require('express');


const app = express();

app.use(express.json());

app.get('/', (req, res) => {
    return res.send(`<><h1>Hello I am Anshuman </h1>
      <h1>It is My First app</h1></>`);
})

app.get('/api/health', (req, res) => {
    return res.send("health Ok!")
})
app.use('/api/user', (req, res) => {
    return res.json({id:1,name:"Anshuman",email:"Anshuman@test.in"})
})
const port = process.env.PORT || 3000;
app.listen(port,()=>console.log('Server is running on port 3000'));