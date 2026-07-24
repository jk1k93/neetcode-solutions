class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs) {
        let result = '';
        for(const str of strs) {
            const strLength = str.length;
            result+=`${strLength}#${str}`;
        }
        return result;
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        const result = [];
        let i=0;
        while(i<str.length) {
            let currStr = '';
            let countString = ''
            let j=i;
            while(true) {
                if(str[j]==='#') {
                    j++;
                    break;
                } else {
                    countString+=`${str[j]}`
                    j++;
                }
            }
            const count = Number(countString);
            if(count > 0) {
                for(let k=0;k<count;k++) {
                    currStr+=`${str[j]}`;
                    j++;
                }
            }
            result.push(currStr);
            currStr = ''
            i=j;
        }
        return result
    }
}
