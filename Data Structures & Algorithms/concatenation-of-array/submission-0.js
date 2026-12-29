class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    getConcatenation(nums) {
        const nums1 = [...nums];
        for (let i=0; i<nums.length; i++) {
            nums1[nums.length + i] = nums[i];
        }
        return nums1;
    }
}
