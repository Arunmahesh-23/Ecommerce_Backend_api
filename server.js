require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const app = express();
connectDB();
app.use(cors());
app.use(express.json());

app.use('/api/auth', require('./routes/auth'));
app.use('/api/password', require('./routes/password'));
app.use('/api/products', require('./routes/product'));
app.use('/api/products', require('./routes/productFilter'));
app.use('/api/products', require('./routes/productDetail'));
app.use('/api/specifications', require('./routes/specification'));
app.use('/api/products', require('./routes/productDetail'));
app.use('/api/deals', require('./routes/deal'));
app.use('/api/bestseller', require('./routes/bestseller'));

app.get('/', (req, res) => res.send('✅ Stackly Backend Running'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));