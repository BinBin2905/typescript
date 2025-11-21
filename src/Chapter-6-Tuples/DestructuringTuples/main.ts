function getName(fullName: string): [string, string] {
  const parts = fullName.split(" ");
  return [parts[0]!, parts[1]!];
}

const [firstName, lastName] = getName("John Doe");
console.log(`First Name: ${firstName}, Last Name: ${lastName}`);

type UserWithAddress = [string, { city: string; country: string }];

const userData: UserWithAddress = [
  "Aragorn",
  { city: "Minas Tirith", country: "Gondor" },
];

const [getUserName, { city, country }] = userData;
console.log(getUserName);
console.log(city);
console.log(country);
