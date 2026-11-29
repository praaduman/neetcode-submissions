class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
    characterReplacement(s: string, k: number): number {
    let  low = 0;
    let high = 0;
    let hm = new Map<string,number>();
    let maxf = 0;
    let maxlen = 0 

    for(high = 0; high < s.length ; high++){
        hm.set(s[high] , (hm.get(s[high]) || 0) +1);

        maxf = Math.max(maxf , hm.get(s[high])!)

        while (high - low +1 - maxf > k ){
            hm.set(s[low] , (hm.get(s[low])!) -1);
            low++;
        }
         maxlen = Math.max(maxlen, high -low +1 )
    }
    return maxlen;
    }
   
}
