let express = require('express');
require('dotenv').config();
let mongoose = require('mongoose');
let cors = require('cors');
const enquiryRouter = require('./App/routes/web/enquiryRoutes');
let app = express();
app.use(cors());

app.use(express.json());

app.use('/api/website/enquiry', enquiryRouter);

mongoose.connect(process.env.DBURL).then(()=>{
    console.log('Connected to MongoDB');
    app.listen(process.env.PORT || 3000, ()=>{
        console.log('Server is Running on Port '+ process.env.PORT);
    });
}).catch((err) => { console.log(err) })
