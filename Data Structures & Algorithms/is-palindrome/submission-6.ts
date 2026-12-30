class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s: string): boolean {
        s = s.toLowerCase()
        let l = 0 , r = s.length - 1;
        while (l < r) {
            while (!this.isValidChar(s[l]) && l < r) l++;
            while (!this.isValidChar(s[r]) && l < r) r--;
            if(s[l] !== s[r]) return false;
            l++;
            r--;
        }
        return true;
    }

    isValidChar(c : string): boolean {
        return (c >= 'a' && c <= 'z') || 
               (c >= '0' && c <= '9')
    }
}
