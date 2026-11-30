class Solution {
    /**
     * @param {number[]} fruits
     * @return {number}
     */
    totalFruit(fruits: number[]): number {
         let l = 0;
    let r =0;
    let maxlen = 0;
    let hm = new Map<number,number>();

    for(r =0; r<fruits.length; r++){
        hm.set(fruits[r] , (hm.get(fruits[r]) || 0) +1);

        while(hm.size > 2){
            hm.set(fruits[l] , hm.get(fruits[l]) -1);
            if(hm.get(fruits[l]) ==0){
                hm.delete(fruits[l])
            }
            l++;
        }
        maxlen = Math.max(maxlen,r-l+1)
    }
    return maxlen;
    }
}
