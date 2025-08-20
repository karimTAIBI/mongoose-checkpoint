// Test file to demonstrate the Mongoose operations
// This file shows how to use the exported functions from app.js

const { 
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
} = require('./app');

// Test data for creating multiple people
const testPeople = [
  { name: "Sarah Johnson", age: 28, favoriteFoods: ["pasta", "burritos", "salad"] },
  { name: "Mike Davis", age: 32, favoriteFoods: ["pizza", "steak", "burritos"] },
  { name: "Mary Wilson", age: 25, favoriteFoods: ["sushi", "pizza"] },
  { name: "John Smith", age: 40, favoriteFoods: ["hamburger", "fries"] }
];

// Example usage of all functions
console.log('🧪 Testing Mongoose Operations...\n');

// Test 1: Create and save a person
console.log('Test 1: Creating and saving a person...');
createAndSavePerson((err, person) => {
  if (err) {
    console.error('❌ Error:', err.message);
  } else {
    console.log('✅ Success:', person.name, 'created with ID:', person._id);
  }
});

// Test 2: Create many people
console.log('\nTest 2: Creating multiple people...');
createManyPeople(testPeople, (err, people) => {
  if (err) {
    console.error('❌ Error:', err.message);
  } else {
    console.log('✅ Success: Created', people.length, 'people');
  }
});

// Test 3: Find people by name
console.log('\nTest 3: Finding people by name...');
setTimeout(() => {
  findPeopleByName("Sarah Johnson", (err, people) => {
    if (err) {
      console.error('❌ Error:', err.message);
    } else {
      console.log('✅ Success: Found', people.length, 'people named Sarah Johnson');
    }
  });
}, 1000);

// Test 4: Find one person by food
console.log('\nTest 4: Finding person by favorite food...');
setTimeout(() => {
  findOneByFood("burritos", (err, person) => {
    if (err) {
      console.error('❌ Error:', err.message);
    } else if (person) {
      console.log('✅ Success: Found person who likes burritos:', person.name);
    } else {
      console.log('ℹ️ No person found who likes burritos');
    }
  });
}, 2000);

// Test 5: Find person by ID
console.log('\nTest 5: Finding person by ID...');
setTimeout(async () => {
  const Person = require('./models/Person');
  const person = await Person.findOne({ name: "Mike Davis" });
  if (person) {
    findPersonById(person._id, (err, foundPerson) => {
      if (err) {
        console.error('❌ Error:', err.message);
      } else {
        console.log('✅ Success: Found person by ID:', foundPerson.name);
      }
    });
  }
}, 3000);

// Test 6: Find, edit, then save
console.log('\nTest 6: Finding, editing, and saving a person...');
setTimeout(async () => {
  const Person = require('./models/Person');
  const person = await Person.findOne({ name: "John Smith" });
  if (person) {
    findEditThenSave(person._id, (err, updatedPerson) => {
      if (err) {
        console.error('❌ Error:', err.message);
      } else {
        console.log('✅ Success: Updated person, new favorite foods:', updatedPerson.favoriteFoods);
      }
    });
  }
}, 4000);

// Test 7: Find and update
console.log('\nTest 7: Finding and updating a person...');
setTimeout(() => {
  findAndUpdate("Sarah Johnson", (err, updatedPerson) => {
    if (err) {
      console.error('❌ Error:', err.message);
    } else {
      console.log('✅ Success: Updated age for', updatedPerson.name, 'to', updatedPerson.age);
    }
  });
}, 5000);

// Test 8: Remove by ID
console.log('\nTest 8: Removing person by ID...');
setTimeout(async () => {
  const Person = require('./models/Person');
  const person = await Person.findOne({ name: "Mike Davis" });
  if (person) {
    removeById(person._id, (err, removedPerson) => {
      if (err) {
        console.error('❌ Error:', err.message);
      } else {
        console.log('✅ Success: Removed person:', removedPerson.name);
      }
    });
  }
}, 6000);

// Test 9: Remove many people
console.log('\nTest 9: Removing people with name "Mary"...');
setTimeout(() => {
  removeManyPeople((err, result) => {
    if (err) {
      console.error('❌ Error:', err.message);
    } else {
      console.log('✅ Success: Removed', result.deletedCount, 'people named Mary');
    }
  });
}, 7000);

// Test 10: Chained query
console.log('\nTest 10: Chained query example...');
setTimeout(() => {
  queryChain((err, people) => {
    if (err) {
      console.error('❌ Error:', err.message);
    } else {
      console.log('✅ Success: Chained query found', people.length, 'people who like burritos');
      people.forEach(person => {
        console.log('  -', person.name, '(age hidden)');
      });
    }
  });
}, 8000);

// Close connection after all tests
setTimeout(() => {
  console.log('\n🏁 All tests completed!');
  const mongoose = require('mongoose');
  mongoose.connection.close(() => {
    console.log('🔌 Database connection closed.');
    process.exit(0);
  });
}, 9000);
