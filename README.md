# Mongoose Checkpoint

This project demonstrates various Mongoose database operations including creating, reading, updating, and deleting documents in MongoDB.

## Features

This checkpoint covers all the required Mongoose operations:

1. ✅ **Create and Save a Record** - Using `document.save()`
2. ✅ **Create Many Records** - Using `Model.create()`
3. ✅ **Find Documents** - Using `Model.find()`
4. ✅ **Find One Document** - Using `Model.findOne()`
5. ✅ **Find by ID** - Using `Model.findById()`
6. ✅ **Classic Updates** - Find, Edit, then Save
7. ✅ **Find and Update** - Using `Model.findOneAndUpdate()`
8. ✅ **Delete One Document** - Using `Model.findByIdAndRemove()`
9. ✅ **Delete Many Documents** - Using `Model.remove()`
10. ✅ **Chain Search Queries** - Using query helpers

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the root directory with your MongoDB Atlas connection string:

```env
MONGO_URI="mongodb+srv://your-username:your-password@your-cluster.mongodb.net/your-database?retryWrites=true&w=majority"
```

**Important Notes:**
- Replace `your-username`, `your-password`, `your-cluster`, and `your-database` with your actual MongoDB Atlas credentials
- Make sure there are no spaces around the `=` sign
- The URI should be surrounded by quotes

### 3. Run the Application

```bash
# Run with Node.js
npm start

# Run with nodemon (for development)
npm run dev
```

## Project Structure

```
mongoose-checkpoint/
├── models/
│   └── Person.js          # Person schema and model
├── app.js                 # Main application with all operations
├── package.json           # Project dependencies
├── env.example           # Example environment file
└── README.md             # This file
```

## Person Schema

The Person model includes the following fields:

- **name** (String, required): Person's name
- **age** (Number): Person's age (0-150)
- **favoriteFoods** (Array of Strings): List of favorite foods
- **timestamps**: Automatically adds `createdAt` and `updatedAt` fields

## Available Functions

All functions are exported from `app.js` and follow the Node.js callback pattern:

### 1. `createAndSavePerson(done)`
Creates and saves a single person document.

### 2. `createManyPeople(arrayOfPeople, done)`
Creates multiple person documents at once.

### 3. `findPeopleByName(personName, done)`
Finds all people with a given name.

### 4. `findOneByFood(food, done)`
Finds one person who has a certain food in their favorites.

### 5. `findPersonById(personId, done)`
Finds a person by their unique `_id`.

### 6. `findEditThenSave(personId, done)`
Finds a person by `_id`, adds "hamburger" to their favorite foods, and saves.

### 7. `findAndUpdate(personName, done)`
Finds a person by name and sets their age to 20.

### 8. `removeById(personId, done)`
Deletes one person by their `_id`.

### 9. `removeManyPeople(done)`
Deletes all people with the name "Mary".

### 10. `queryChain(done)`
Finds people who like burritos, sorts by name, limits to 2 documents, and hides their age.

## Example Usage

```javascript
const { createAndSavePerson, findPeopleByName } = require('./app');

// Create a person
createAndSavePerson((err, person) => {
  if (err) console.error(err);
  else console.log('Person created:', person);
});

// Find people by name
findPeopleByName("John Doe", (err, people) => {
  if (err) console.error(err);
  else console.log('Found people:', people);
});
```

## Testing

When you run the application, it will automatically execute all the example operations and display the results in the console. Each operation is clearly labeled and shows the results.

## Important Notes

1. **Array Updates**: When updating arrays in Mongoose, remember to use `document.markModified('fieldName')` to ensure the changes are saved.

2. **Connection Options**: The application uses `useNewUrlParser: true` and `useUnifiedTopology: true` for optimal MongoDB connection.

3. **Error Handling**: All functions include proper error handling and logging.

4. **Callback Pattern**: All functions use the Node.js callback pattern with `(err, data)` parameters.

## Troubleshooting

- **Connection Issues**: Make sure your MongoDB Atlas cluster is running and accessible
- **Authentication**: Verify your username and password in the connection string
- **Network**: Ensure your IP address is whitelisted in MongoDB Atlas
- **Database**: Make sure the database name in the connection string exists

## Dependencies

- **mongoose**: MongoDB object modeling for Node.js
- **dotenv**: Load environment variables from .env file
- **nodemon**: Development server with auto-restart (dev dependency)
