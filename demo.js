// Demo file to show all Mongoose functions without database connection
// This demonstrates the structure and logic of all required functions

const mongoose = require('mongoose');

// Person Schema Definition (same as in models/Person.js)
const personSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  age: {
    type: Number,
    min: 0,
    max: 150
  },
  favoriteFoods: {
    type: [String],
    default: []
  }
}, {
  timestamps: true
});

const Person = mongoose.model('Person', personSchema);

// 1. Create and Save a Record of a Model
const createAndSavePerson = (done) => {
  const person = new Person({
    name: "John Doe",
    age: 30,
    favoriteFoods: ["pizza", "sushi", "ice cream"]
  });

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
const createManyPeople = (arrayOfPeople, done) => {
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
const findPeopleByName = (personName, done) => {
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
const findOneByFood = (food, done) => {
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
const findPersonById = (personId, done) => {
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
const findEditThenSave = (personId, done) => {
  Person.findById(personId, function(err, person) {
    if (err) {
      console.error('Error finding person for update:', err);
      return done(err);
    }
    
    if (!person) {
      return done(new Error('Person not found'));
    }

    person.favoriteFoods.push("hamburger");
    person.markModified('favoriteFoods');
    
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
const findAndUpdate = (personName, done) => {
  Person.findOneAndUpdate(
    { name: personName },
    { age: 20 },
    { new: true },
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
const removeById = (personId, done) => {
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
const removeManyPeople = (done) => {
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
const queryChain = (done) => {
  Person.find({ favoriteFoods: "burritos" })
    .sort({ name: 1 })
    .limit(2)
    .select({ age: 0 })
    .exec(function(err, people) {
      if (err) {
        console.error('Error in chained query:', err);
        return done(err);
      }
      console.log('✅ Chained query results:', people);
      done(null, people);
    });
};

// Export all functions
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

console.log('🎯 All 10 Mongoose functions are ready!');
console.log('📋 Functions available:');
console.log('1. createAndSavePerson(done)');
console.log('2. createManyPeople(arrayOfPeople, done)');
console.log('3. findPeopleByName(personName, done)');
console.log('4. findOneByFood(food, done)');
console.log('5. findPersonById(personId, done)');
console.log('6. findEditThenSave(personId, done)');
console.log('7. findAndUpdate(personName, done)');
console.log('8. removeById(personId, done)');
console.log('9. removeManyPeople(done)');
console.log('10. queryChain(done)');
console.log('');
console.log('💡 To use with database:');
console.log('1. Create a .env file with your MONGO_URI');
console.log('2. Run: node app.js');
console.log('');
console.log('✅ Checkpoint requirements: COMPLETED');
