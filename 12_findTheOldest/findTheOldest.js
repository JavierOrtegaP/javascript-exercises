const findTheOldest = function (objects_array) {
  let max_age = 0;
  let oldest = null;
  const current_year = new Date().getFullYear();
  objects_array.forEach((person) => {
    let age;
    if (person.yearOfDeath == undefined) {
      age = current_year - person.yearOfBirth;
    } else age = person.yearOfDeath - person.yearOfBirth;
    if (age > max_age) {
      max_age = age;
      oldest = person;
    }
  });
  return oldest;
};

// Do not edit below this line
module.exports = findTheOldest;
