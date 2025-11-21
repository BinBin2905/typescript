function getName(fullName) {
    const parts = fullName.split(" ");
    return [parts[0], parts[1]];
}
const [firstName, lastName] = getName("John Doe");
console.log(`First Name: ${firstName}, Last Name: ${lastName}`);
const userData = [
    "Aragorn",
    { city: "Minas Tirith", country: "Gondor" },
];
const [getUserName, { city, country }] = userData;
console.log(getUserName);
console.log(city);
console.log(country);
export {};
//# sourceMappingURL=main.js.map