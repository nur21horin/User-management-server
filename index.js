const express=require('express');
const cors=require('cors');
const app=express();

const port =process.env.PORT || 5000;

app.use(cors());
app.use(express.json())

const users=[
  { id: 1, name: 'Nur', email: 'Nur@gmail.com' },
  { id: 2, name: 'Ayesha', email: 'ayesha.khan@example.com' },
  { id: 3, name: 'Rahim', email: 'rahim.bd@gmail.com' },
  { id: 4, name: 'Fatima', email: 'fatima.ali@yahoo.com' },
  { id: 5, name: 'Kabir', email: 'kabir.dev@outlook.com' },
  { id: 6, name: 'Lamia', email: 'lamia.rose@gmail.com' },
  { id: 7, name: 'Tanvir', email: 'tanvir.coder@hotmail.com' },
  { id: 8, name: 'Meher', email: 'meher.jahan@protonmail.com' },
  { id: 9, name: 'Zahid', email: 'zahid.tech@gmail.com' },
  { id: 10, name: 'Sadia', email: 'sadia.writer@icloud.com' }
]

app.get('/users',(req,res)=>{
    res.send(users);
})

app.post('/users',(req,res)=>{
    console.log('post api hitting')
    console.log(req.body);
    const newUser=req.body;
    newUser.id=users.length+1;
    users.push(newUser);
    res.send(newUser);
})

app.get('/',(req,res)=>{
    res.send('users managemnet mama server is on')
})

app.listen(port,()=>{
    console.log(`${port}`)
})