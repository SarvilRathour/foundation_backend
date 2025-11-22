import express,{Application,Request,Response} from 'express';
const app:Application=express();
const port:number=3000;
app.get('/health',(req:Request,res:Response)=>{
  // res.send("hello world");
  const data={
    "status":"ok",
    "message":"server is running",
  }
  res.json(data);
  console.log(req.headers);
  console.log(req.method);
  console.log(req.url);
  console.log(req.protocol);
  console.log(req.ip);
});
try{
  app.listen(port,():void=>{
    console.log(`Server running on http://localhost:${port}`);
  });
  
}catch(error:any){
  console.error(`Error starting server:${error.message}`);
}
