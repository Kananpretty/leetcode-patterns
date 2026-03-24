const twoSum = (nums, target) => {
  let numHashObj = new Map();

  for (i = 0; i < nums.length; i++) {
    const diff = target - nums[i];

    if (numHashObj.has(diff)) {
      return [numHashObj.get(diff), i];
    }

    numHashObj.set(nums[i], i);
  }

  return "no pair found";
};

const nums = [3, 2, 4];
const target = 6;

console.log(twoSum(nums, target));
