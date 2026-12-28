const express=require("express");
const app=express();
app.get("/greet/:name",(req,res)=>{
    const name=req.params.name;
    res.send(`Hello,${name}!`);
});
app.get("/calc/:a/:b",(req,res)=>{
 const a=Number(req.params.a);
 const b=Number(req.params.b);
 const sum=a+b;
 res.send(`Sum:${sum}`);
});
app.use(express.json());
app.post("/echo",(req,res)=>{
    res.status(201).json(req.body);
});
app.post("/echo", (req, res) => {
    res.status(201).json(req.body);
});
app.get("/products/:id",(req,res)=>{
    const id=Number(req.params.id);
    if(id===1 || id===2 || id===3){
        res.send(`Name:${id}`);
    }
    else {
        res.status(404).json("Server Not Found");
    }
});
app.listen(3000,()=>{
    console.log("Server running on port 3000");
});
