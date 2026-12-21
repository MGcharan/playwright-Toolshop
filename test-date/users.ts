function getRandomItem(arr: string[]) {
  return arr[Math.floor(Math.random() * arr.length)]
}

function getRandomNumber(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

export const generateUser = () => {
  const timestamp = Date.now()

  const firstNames = ['Ram', 'Priya', 'Karthik', 'Divya', 'Arun', 'Meena', 'Vijay', 'Lakshmi']
  const lastNames = ['Kumar', 'Sharma', 'Rajan', 'Nair', 'Patel', 'Singh', 'Reddy', 'Iyer']
  const cities = ['Chennai', 'Trichy', 'Madurai', 'Coimbatore', 'Salem', 'Erode']
  const states = ['Tamilnadu', 'Karnataka', 'Kerala', 'Andhra Pradesh']
  const streets = ['Main Road', 'Lake View St', 'Park Avenue', 'Temple Street', 'Gandhi Nagar']
  const countries = ['India', 'Australia', 'Germany', 'Canada', 'France']

  return {
    firstName: getRandomItem(firstNames),
    lastName: getRandomItem(lastNames),
    dob: `${getRandomNumber(1980, 2000)}-${String(getRandomNumber(1, 12)).padStart(2, '0')}-${String(getRandomNumber(1, 28)).padStart(2, '0')}`,
    country: getRandomItem(countries),
    postalCode: String(getRandomNumber(100000, 999999)),
    houseNumber: String(getRandomNumber(1, 200)),
    street: getRandomItem(streets),
    city: getRandomItem(cities),
    state: getRandomItem(states),
    phone: `98${getRandomNumber(10000000, 99999999)}`,
    email: `test_${timestamp}@yopmail.com`,
    password: 'TestUser_12345!'
  }
}