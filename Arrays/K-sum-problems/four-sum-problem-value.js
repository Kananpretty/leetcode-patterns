const threeSum = (nums, target) => {
  nums.sort((a, b) => a - b);
  let numHashObj = new Map();

  for (let i = 0; i < nums.length - 3; i++) {
    if (i > 0 && nums[i] === nums[i + 1]) continue;

    for (let j = i + 1; j < nums.length - 2; j++) {
      if (j > 0 && nums[j] === nums[j + 1]) continue;

      let left = j + 1;
      let right = nums.length - 1;

      while (left < right) {
        const sum = nums[i] + nums[j] + nums[left] + nums[right] - target;

        if (sum === 0) {
          return [nums[i], nums[j], nums[left], nums[right]];
        } else if (sum < 0) {
          left++;
        } else {
          right--;
        }
      }
    }
  }

  return "no triplet found";
};

console.log(threeSum([2, 4, 7, 9, 3, 1], 10));
