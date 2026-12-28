// const mongoose = require('mongoose');
// const mongoURL = "mongodb://localhost:27017/mydatabase";

// mongoose.connect(mongoURL, { useNewUrlParser: true, useUnifiedTopology: true })
// const db = mongoose.connection;
// db.on('connected', () => {
//     console.log('MongoDB connected successfully');
// }); 
// db.on('error', (err) => {
//     console.error('MongoDB connection error:', err);
// });
// db.on('disconnected', () => {
//     console.log('MongoDB disconnected');
// });


// module.exports = db;



const mongoose = require('mongoose');

const mongoURL = 'mongodb://127.0.0.1:27017/mydatabase';

const connectDB = async () => {
    try {
        await mongoose.connect(mongoURL);

        console.log('MongoDB connected successfullyyy');
    } catch (err) {
        console.error('MongoDB connection error:', err.message);
        process.exit(1);
    }
};
mongoose.connection.on('disconnected', () => {
    console.log('MongoDB disconnected!');
});

module.exports = connectDB;
