const express=require('express');
const app=express();
const path=require('path');
const port=process.env.PORT || 3000;
const logger=require('./middleware/logger');
const orderroutes=require('./routes/orderRoutes');
const emitter = require("./config/events");

//Registers middleware
app.use(express.static(path.join(__dirname,'public')));
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(logger)

//Connects routes
app.use('/api/orders',orderroutes);



emitter.on("orderCreated", (order) => {
  console.log("New order received:", order.id);
});

//Listens for incoming requests
app.listen(port,()=>{
    console.log(`Server is running on port ${port}`);
});
