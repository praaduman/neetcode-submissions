class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    pivotIndex(nums: number[]): number {
        let left =0;
        let sum = 0;
        for(let i =0; i<nums.length; i++){
            sum = sum + nums[i];
        }
        for(let i =0; i<nums.length ; i++){
            if(i !==0 ){
                left = left + nums[i-1]
            }
            let right = sum - left - nums[i]
            if(left == right ){
                return i;
            }
        }
          return -1;
    }
  
}
