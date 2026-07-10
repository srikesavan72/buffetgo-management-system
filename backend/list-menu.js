const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');
const MenuItem = require('./src/models/MenuItem');

dotenv.config({ path: path.join(__dirname, '.env') });

const checkMenu = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/buffet_system');
        console.log('Connected to DB');
        const items = await MenuItem.find({});
        console.log('--- MENU ITEMS IN DATABASE ---');
        console.log(JSON.stringify(items, null, 2));
        console.log('------------------------------');
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

checkMenu();
