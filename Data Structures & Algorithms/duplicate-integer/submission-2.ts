class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    /**
     * input: [1,2,3,4,5,6,7]
     */
    hasDuplicate(nums: number[]): boolean {
        const map = new Map<number,number>();
        for(let i = 0; i <= nums.length; i++) {
            if(map.has(nums[i])) return true;
            map.set(nums[i],i)
        }
        return false;
    }
}
