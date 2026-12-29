class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    getConcatenation(nums) {
        return [...nums, ...nums];
        // const arrLength = nums.length;
        // const result = new Array(arrLength * 2);

        // for (let i=0; i<arrLength; i++) {
        //     result[i] = nums[i];
        //     result[arrLength + i] = nums[i];
        // }
        // // console.log(result);

        // return result;
    }
}
