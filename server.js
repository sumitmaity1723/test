// const expreess = require('express');
// const app = expreess();
// const db = require('./db');

// app.get('/', (req, res) => {
//     res.send('Welcome to the Hotel...... how can i help you? we have list of menus ');
// });

// app.listen(3000, () => {
//     console.log('Server is running on port 3000');
// });




const express = require('express');
const connectDB = require('./db');

const app = express();
const Person = require('./models/person');
const menuItem = require('./models/menuItem');
// const bodyParser = require('body-parser');
// app.use(bodyParser.json());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Welcome to the Hotel...... how can i help you? we have list of menus');
});

app.post('/person', async (req, res) => {
    try {
        const data = req.body;
        const newPerson = new Person(data);
        await newPerson.save();
        console.log('Person created successfully:', newPerson);
        res.status(201).json({ message: 'Person created successfully', person: newPerson });
    } catch (error) {
        console.error('Error creating person:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
});

app.get('/person', async (req, res) => {
    try {
        const persons = await Person.find();
        console.log('Retrieved persons:', persons);
        res.status(200).json(persons);
    } catch (error) {
        console.error('Error retrieving persons:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
});

// app.post('/menuItem/', async (req, res) => {
//     try {
//         const data = req.body;
//         const newMenuItem = new menuItem(data);
//         await newMenuItem.save();
//         console.log('Menu item created successfully:', newMenuItem);
//         res.status(201).json({ message: 'Menu item created successfully', menuItem: newMenuItem });
//     } catch (error) {
//         console.error('Error creating menu item:', error);
//         res.status(500).json({ message: 'Internal server error' });
//     }
// });


app.post('/menuItem/', async (req, res) => {
    try {
        const data = req.body;

        if (Array.isArray(data)) {

            // For multiple menu items
            const newMenuItems = await menuItem.insertMany(data);

            console.log('Menu items created successfully:', newMenuItems);

            res.status(201).json({
                message: 'All menu items created successfully',
                menuItems: newMenuItems
            });

        } else {

            // For a single menu item
            const newMenuItem = new menuItem(data);
            await newMenuItem.save();

            console.log('Menu item created successfully:', newMenuItem);

            res.status(201).json({
                message: 'Menu item created successfully',
                menuItem: newMenuItem
            });
        }

    } catch (error) {
        console.error('Error creating menu item:', error);

        res.status(400).json({
            message: 'Error creating menu item',
            error: error.message
        });
    }
});


app.get('/menuItem/', async (req, res) => {
    try {
        const menuItems = await menuItem.find();
        console.log('Retrieved menu items:', menuItems);
        res.status(200).json(menuItems);
    } catch (error) {
        console.error('Error retrieving menu items:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
});


const PORT = 3000;

const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
};

startServer();
