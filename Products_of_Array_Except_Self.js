class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        const result = [];
        let multiply = 1;
        let zeroesCount = 0;
        for (const num of nums) {
            if (num !== 0) {
                multiply *= num;
            } else {
                zeroesCount++;
            }
        }

        if (zeroesCount > 1) {
            return Array(nums.length).fill(0);
        }

        for (const num of nums) {
            if (zeroesCount > 0) {
                if (num !== 0) {
                    result.push(0);
                } else {
                    result.push(multiply);
                }
            } else {
                result.push(multiply / num);
            }
        }
        return result;
    }
}
