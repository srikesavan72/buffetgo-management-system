const mongoose = require('mongoose');

const feedbackSchema = mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: 'User',
        },
        rating: { type: Number, required: true, min: 1, max: 5 },
        comment: { type: String, required: true },
        photos: [{ type: String }],
        locationName: { type: String },
    },
    { timestamps: true }
);

const Feedback = mongoose.model('Feedback', feedbackSchema);
module.exports = Feedback;
