const express = require('express')
const dotenv = require('dotenv').config()
const path = require('path');
const cors = require('cors')
const port = process.env.port;
const app = express()
app.use(require('./midleware/cors'))
app.use(express.json())
app.use(express.urlencoded({ extended: true }));
const connectDb= require('./congfig/configDb');
connectDb();


app.use('/auth',require('./routes/auth.Routes'));
app.use('/uploads',express.static(path.join(__dirname,'uploads')));
app.use('/category' , require('./routes/categoryRoutes') )
app.use('/subcategory' , require('./routes/subCategoryRoutes'))
app.use('/product' , require('./routes/productRoutes') )
app.use('/user',require('./routes/userRoutes'));
app.use('/order',require('./routes/orderRoutes'));





app.listen(port , console.log(`sever working in port ${port}`))
