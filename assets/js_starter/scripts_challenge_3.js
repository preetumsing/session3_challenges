// Challenge 3 Starter
// Create the class and use the constructor method
class UserObject {
    constructor(firstName, lastName, age, isStudent, address, skills, socialProfiles, isEmployed) {
        this.firstName = firstName;
        this.lastName = lastName;
        this.age = age;
        this.isStudent = isStudent;
        this.address = address;
        this.skills = skills;
        this.socialProfiles = socialProfiles;
        this.isEmployed = isEmployed;
    }
}

// Create an instance of the ComplexObject class (hint: add the properties)
const userObjectInstance = new UserObject(
    "Preetumsing",
    "Luchowa",
    36,
    true,
    {street: '8 John St', city: 'Perth', zipCode: '5162'},
    ['JavaScript', 'PHP', '3D-Modelling'],
    { facebook: 'ashLuchowa', linkedIn: '@ashLuchowa'},
    true,
)

// Log the new instance of the object
console.table(userObjectInstance);