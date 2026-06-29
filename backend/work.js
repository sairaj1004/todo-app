let num= [1,2,3,6,4,3,7,4,2,6,8,2,5,9,0,1];

let unique = [];

for (let i = 0; i < num.length; i++) {
    if (!unique.includes(num[i])) {
        unique.push(num[i]);
    }
}
console.log(unique);