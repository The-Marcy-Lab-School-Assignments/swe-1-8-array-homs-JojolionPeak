const filterVipUsers = (users, vipUserIdsSet) => {
  //create array of only vip users
  return users.filter((user) => vipUserIdsSet.has(user.id))
};

const multiplicativeAverage = (nums) => {
 //multiply all the numbers together, then delete by the total amount of nums
 return nums.reduce((acc, cur) => acc * cur, 1)/nums.length
};

module.exports = {
  filterVipUsers,
  multiplicativeAverage,
};
