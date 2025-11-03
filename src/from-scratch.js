// find
const getUserById = (users, id) => {
 return users.find((user) => id === user.id)
 };

// findIndex
const getIndexOfApple = (foods) => {
  return foods.findIndex((food) => food.name === 'apple')
 };

// reduce
const getSquaredTotal = (nums) => {
  const squared = nums.reduce((accumulator, currentValue) => {
    return accumulator + (currentValue * currentValue)
 }, 0)
 return squared;
}
// every
const hasOnlyEvenNumbers = (nums) => {
  if (nums.length === 0) {
    return false
  }
  const evenNums = nums.every((num) => num % 2 === 0)
  return evenNums
 };

// some
const anyGreaterThan10 = (nums) => {
  if (nums.length === 0) {
    return false
  }
  const largeNums = nums.some((num) => (num - 10) > 0)
  return largeNums
 };

// Use your judgement to decide which array method to use!
const roundAll = (nums) => {
  const roundedNums = nums.map((num) => Math.round(num))
  return roundedNums
 };

const onlyStrings = (array) => {
  const newArr = array.filter((ele) => typeof ele === "string")
  return newArr
 };

const stringsToLength = (array) => {
  return array.map((ele) => ele.length)
 };

const totalGreaterThanGiven = (nums, given) => {
  const total = nums.reduce((acc, cur) => {
    return acc + cur
  }, 0)
  if (total > given) {
    return true
  }
  return false
  //return nums.reduce((acc, cur) => acc + cur, 0) > given
 };

const numberOfLongWords = (words) => {
  const newWords = words.filter((word) => word.length > 4).length
  return newWords
 };

const numberOfCharacters = (str) => {
  const characters = {}
  const newArr = str.split("")
  newArr.forEach((char) => {
    if (characters[char]) {
      characters[char]++
    } else {
      characters[char] = 1
    }
  })
  return characters
 };

const removeJerkFromCompany = (people) => {
  return people.splice(people.findIndex((person) => person.personality === "jerk"), 1)
 };

const chosenCoordinates = (arr, given) => {
  return arr.find((coords) => (coords[0] + coords[1]) === given)
 };

// Sorting Functions
const sortWords = (array) => {
  const arrCopy = [...array]
  return arrCopy.sort()
 };

const sortNumbers = (array) => {
  const arrCopy = [...array]
  return arrCopy.sort((a, b) => a - b)
 };

const sortNumbersBetter = (array, isDescending) => {
  const arrCopy = [...array]
  return isDescending ? arrCopy.sort((a, b) => b - a) : arrCopy.sort((a, b) => a - b)
 };

const sortUsersByOrder = (array) => {
  const arrCopy = [...array]
  return arrCopy.sort((a, b) => a.order - b.order)
 };

const sortUsersByName = (arr) => {
    return arr.toSorted((a, b) => {
      if (a.name < b.name) {
        return -1
      } else if (a.name > b.name) {
        return 1
      }
      return 0
    })
 };


module.exports = {
  getUserById,
  getSquaredTotal,
  hasOnlyEvenNumbers,
  getIndexOfApple,
  numberOfCharacters,
  anyGreaterThan10,
  roundAll,
  removeJerkFromCompany,
  onlyStrings,
  chosenCoordinates,
  stringsToLength,
  totalGreaterThanGiven,
  numberOfLongWords,
  sortWords,
  sortNumbers,
  sortNumbersBetter,
  sortUsersByOrder,
  sortUsersByName,
};
