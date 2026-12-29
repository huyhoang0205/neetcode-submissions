class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
      const map = new Map<string,string[]>()
      for(let i = 0; i < strs.length; i++) {
        const ordStr = strs[i].split("").sort().join("");
        map.set(ordStr, [...map.get(ordStr) ?? [] , strs[i]]);
      }
      const rs = []
      for(const [key,value] of map) {
        rs.push(value);
      }

      return rs;
    }
}
