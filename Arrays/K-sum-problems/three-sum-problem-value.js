const threeSum = (nums, target) => {
  nums.sort((a, b) => a - b);

  for (i = 0; i < nums.length - 2; i++) {
    if (i > 0 && nums[i] === nums[i + 1]) continue;

    let left = i + 1;
    let right = nums.length - 1;

    while (left < right) {
      const sum = nums[i] + nums[left] + nums[right] - target;

      if (sum === 0) {
        return [nums[i], nums[left], nums[right]];
      } else if (sum < 0) {
        left++;
      } else {
        right--;
      }
    }
  }

  return "no triplet found";
};

console.log(threeSum([2, 4, 7, 9, 3, 1], 12));
