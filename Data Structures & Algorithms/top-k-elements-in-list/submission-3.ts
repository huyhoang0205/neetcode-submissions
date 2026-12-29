class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {
        const map = new Map<number,number>();// number - frequent
        for(let i = 0; i < nums.length; i++) {
            if(map.has(nums[i])) {
                const curFreq = map.get(nums[i]);
                map.set(nums[i], curFreq + 1);
                continue;
            }
            map.set(nums[i], 1);
        }
        let result = [];
        for(const pair of map) {
            result.push(pair);
        }
        result = result.sort((a,b)=> b[1] - a[1]).map((i) => i[0]);
        return result.length < k ? result : result.slice(0,k);
    }
}
