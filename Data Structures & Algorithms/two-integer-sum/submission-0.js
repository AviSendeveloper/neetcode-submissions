class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        const hash = {};

        for (let i=0; i<nums.length; i++) {
            if (hash[nums[i]] != undefined) {
                return [i, hash[nums[i]]];
            }
            hash[target - nums[i]] = i;
        }

        return [];
    }
}
