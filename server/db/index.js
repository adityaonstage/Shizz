const mongoose = require(`mongoose`);

function connectDb() {
    return new Promise((resolve, reject) => {
        const dbUrl = "mongodb+srv://aditya:Aditya%40123@nodeexpressprojects.r3sm8by.mongodb.net/shizzDb?retryWrites=true&w=majority&appName=NodeExpressProjects";
        mongoose.connect(dbUrl);
        const connection = mongoose.connection;
        connection.on(`error`, reject);
        connection.on(`open`, resolve);
    });
}

module.exports = {
    connectDb
}