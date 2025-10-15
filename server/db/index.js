const mongoose = require(`mongoose`);

function connectDb() {
    return new Promise((resolve, reject) => {
        const dbUrl = process.env.DATABASE_URL;
        mongoose.connect(dbUrl);
        const connection = mongoose.connection;
        connection.on(`error`, reject);
        connection.on(`open`, resolve);
    });
}

module.exports = {
    connectDb
}