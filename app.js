const express=require("express");

const app=express();

const işçilər = 
[
  { "id": 21,"name": "Gilbert`", "age": 32 },
  { "id": 43,"name": "Simon", "age": 98 },
  { "id": 7,"name": "Daphne", "age": 20 }
]


app.get('/',(req,res)=>{
    res.send(işçilər)
})

app.listen(3000,()=>{
    console.log("Server işləyir")
})
