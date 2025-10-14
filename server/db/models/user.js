const mongoose = require(`mongoose`);
const GeoJSON = require(`mongoose-geojson-schema`);

const { Schema } = mongoose;

const schema = new Schema({
    displayName: String,
    gender: String,
    message: String,
    profilePictureUrl: String,
    position: {
        type: { type: String, enum: ['Point'], required: true },
        coordinates: { type: [Number], required: true }
    }
});

schema.index({ position: `2dsphere` });

module.exports = mongoose.model(`User`, schema);