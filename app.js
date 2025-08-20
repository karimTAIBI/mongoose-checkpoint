require('dotenv').config();
const mongoose = require('mongoose');
const Person = require('./models/Person');

// Set strictQuery to false to suppress deprecation warning
mongoose.set('strictQuery', false);

// Connect to MongoDB Atlas database if MONGO_URI is provided
// Otherwise, use a local MongoDB connection for testing
const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/mongoose-checkpoint';

mongoose.connect(mongoUri, { 
  useNewUrlParser: true, 
  useUnifiedTopology: true 
});

// Handle connection events
mongoose.connection.on('connected', () => {
  console.log('✅ Connected to MongoDB Atlas successfully!');
});

mongoose.connection.on('error', (err) => {
  console.error('❌ MongoDB connection error:', err);
});

mongoose.connection.on('disconnected', () => {
  console.log('🔌 Disconnected from MongoDB');
});

// 1. Create and Save a Record of a Model
// This function creates a single person document and saves it to the database
const createAndSavePerson = (done) => {
  // Create a new person document instance
  const person = new Person({
    name: "John Doe",
    age: 30,
    favoriteFoods: ["pizza", "sushi", "ice cream"]
  });

  // Save the document to the database
  person.save(function(err, data) {
    if (err) {
      console.error('Error saving person:', err);
      return done(err);
    }
    console.log('✅ Person saved successfully:', data);
    done(null, data);
  });
};

// 2. Create Many Records with model.create()
// This function creates multiple person documents at once
const createManyPeople = (arrayOfPeople, done) => {
  // Use Model.create() to save multiple documents
  Person.create(arrayOfPeople, function(err, people) {
    if (err) {
      console.error('Error creating people:', err);
      return done(err);
    }
    console.log('✅ Multiple people created successfully:', people);
    done(null, people);
  });
};

// 3. Use model.find() to Search Your Database
// This function finds all people with a given name
const findPeopleByName = (personName, done) => {
  // Find all people with the specified name
  Person.find({ name: personName }, function(err, people) {
    if (err) {
      console.error('Error finding people by name:', err);
      return done(err);
    }
    console.log(`✅ Found ${people.length} people with name "${personName}":`, people);
    done(null, people);
  });
};

// 4. Use model.findOne() to Return a Single Matching Document
// This function finds one person who has a certain food in their favorites
const findOneByFood = (food, done) => {
  // Find one person with the specified food in their favorites
  Person.findOne({ favoriteFoods: food }, function(err, person) {
    if (err) {
      console.error('Error finding person by food:', err);
      return done(err);
    }
    console.log(`✅ Found person who likes "${food}":`, person);
    done(null, person);
  });
};

// 5. Use model.findById() to Search Your Database By _id
// This function finds a person by their unique _id
const findPersonById = (personId, done) => {
  // Find person by their unique _id
  Person.findById(personId, function(err, person) {
    if (err) {
      console.error('Error finding person by ID:', err);
      return done(err);
    }
    console.log(`✅ Found person with ID "${personId}":`, person);
    done(null, person);
  });
};

// 6. Perform Classic Updates by Running Find, Edit, then Save
// This function finds a person by _id, adds "hamburger" to their favorite foods, and saves
const findEditThenSave = (personId, done) => {
  // Find person by _id
  Person.findById(personId, function(err, person) {
    if (err) {
      console.error('Error finding person for update:', err);
      return done(err);
    }
    
    if (!person) {
      return done(new Error('Person not found'));
    }

    // Add "hamburger" to favorite foods
    person.favoriteFoods.push("hamburger");
    
    // Mark the favoriteFoods field as modified (important for arrays)
    person.markModified('favoriteFoods');
    
    // Save the updated person
    person.save(function(err, updatedPerson) {
      if (err) {
        console.error('Error saving updated person:', err);
        return done(err);
      }
      console.log('✅ Person updated successfully:', updatedPerson);
      done(null, updatedPerson);
    });
  });
};

// 7. Perform New Updates on a Document Using model.findOneAndUpdate()
// This function finds a person by name and sets their age to 20
const findAndUpdate = (personName, done) => {
  // Find person by name and update their age to 20
  // { new: true } returns the updated document instead of the original
  Person.findOneAndUpdate(
    { name: personName }, // search criteria
    { age: 20 }, // update data
    { new: true }, // options: return updated document
    function(err, updatedPerson) {
      if (err) {
        console.error('Error updating person:', err);
        return done(err);
      }
      console.log(`✅ Updated age for "${personName}":`, updatedPerson);
      done(null, updatedPerson);
    }
  );
};

// 8. Delete One Document Using model.findByIdAndRemove
// This function deletes one person by their _id
const removeById = (personId, done) => {
  // Find and remove person by _id
  Person.findByIdAndRemove(personId, function(err, removedPerson) {
    if (err) {
      console.error('Error removing person:', err);
      return done(err);
    }
    console.log(`✅ Removed person with ID "${personId}":`, removedPerson);
    done(null, removedPerson);
  });
};

// 9. Delete Many Documents with model.remove()
// This function deletes all people with the name "Mary"
const removeManyPeople = (done) => {
  // Remove all people with name "Mary"
  Person.remove({ name: "Mary" }, function(err, result) {
    if (err) {
      console.error('Error removing people:', err);
      return done(err);
    }
    console.log('✅ Removed people with name "Mary":', result);
    done(null, result);
  });
};

// 10. Chain Search Query Helpers to Narrow Search Results
// This function finds people who like burritos, sorts by name, limits to 2, and hides age
const queryChain = (done) => {
  // Chain multiple query methods to create a complex search
  Person.find({ favoriteFoods: "burritos" }) // Find people who like burritos
    .sort({ name: 1 }) // Sort by name (1 = ascending)
    .limit(2) // Limit results to 2 documents
    .select({ age: 0 }) // Hide the age field (0 = exclude)
    .exec(function(err, people) { // Execute the query
      if (err) {
        console.error('Error in chained query:', err);
        return done(err);
      }
      console.log('✅ Chained query results:', people);
      done(null, people);
    });
};

// Export all functions for use in tests or other modules
module.exports = {
  createAndSavePerson,
  createManyPeople,
  findPeopleByName,
  findOneByFood,
  findPersonById,
  findEditThenSave,
  findAndUpdate,
  removeById,
  removeManyPeople,
  queryChain
};

// Example usage and testing
const runExamples = async () => {
  try {
    console.log('🚀 Starting Mongoose operations examples...\n');

    // Example 1: Create and save a person
    console.log('1. Creating and saving a person...');
    await new Promise((resolve) => {
      createAndSavePerson((err, data) => {
        if (err) console.error(err);
        resolve();
      });
    });

    // Example 2: Create many people
    console.log('\n2. Creating multiple people...');
    const samplePeople = [
      { name: "Alice Johnson", age: 25, favoriteFoods: ["pasta", "salad"] },
      { name: "Bob Smith", age: 35, favoriteFoods: ["steak", "burritos"] },
      { name: "Mary Wilson", age: 28, favoriteFoods: ["pizza", "burritos"] }
    ];
    
    await new Promise((resolve) => {
      createManyPeople(samplePeople, (err, data) => {
        if (err) console.error(err);
        resolve();
      });
    });

    // Example 3: Find people by name
    console.log('\n3. Finding people by name...');
    await new Promise((resolve) => {
      findPeopleByName("Alice Johnson", (err, data) => {
        if (err) console.error(err);
        resolve();
      });
    });

    // Example 4: Find one person by food
    console.log('\n4. Finding person by favorite food...');
    await new Promise((resolve) => {
      findOneByFood("burritos", (err, data) => {
        if (err) console.error(err);
        resolve();
      });
    });

    // Example 5: Find person by ID (we'll need to get an ID first)
    console.log('\n5. Finding person by ID...');
    const person = await Person.findOne({ name: "Bob Smith" });
    if (person) {
      await new Promise((resolve) => {
        findPersonById(person._id, (err, data) => {
          if (err) console.error(err);
          resolve();
        });
      });
    }

    // Example 6: Find, edit, then save
    console.log('\n6. Finding, editing, and saving a person...');
    if (person) {
      await new Promise((resolve) => {
        findEditThenSave(person._id, (err, data) => {
          if (err) console.error(err);
          resolve();
        });
      });
    }

    // Example 7: Find and update
    console.log('\n7. Finding and updating a person...');
    await new Promise((resolve) => {
      findAndUpdate("Alice Johnson", (err, data) => {
        if (err) console.error(err);
        resolve();
      });
    });

    // Example 8: Remove by ID
    console.log('\n8. Removing person by ID...');
    const personToRemove = await Person.findOne({ name: "Bob Smith" });
    if (personToRemove) {
      await new Promise((resolve) => {
        removeById(personToRemove._id, (err, data) => {
          if (err) console.error(err);
          resolve();
        });
      });
    }

    // Example 9: Remove many people
    console.log('\n9. Removing people with name "Mary"...');
    await new Promise((resolve) => {
      removeManyPeople((err, data) => {
        if (err) console.error(err);
        resolve();
      });
    });

    // Example 10: Chained query
    console.log('\n10. Chained query example...');
    await new Promise((resolve) => {
      queryChain((err, data) => {
        if (err) console.error(err);
        resolve();
      });
    });

    console.log('\n✅ All examples completed!');
    
    // Close the database connection
    mongoose.connection.close(() => {
      console.log('🔌 Database connection closed.');
      process.exit(0);
    });

  } catch (error) {
    console.error('❌ Error running examples:', error);
    process.exit(1);
  }
};

// Run examples if this file is executed directly
if (require.main === module) {
  runExamples();
}
