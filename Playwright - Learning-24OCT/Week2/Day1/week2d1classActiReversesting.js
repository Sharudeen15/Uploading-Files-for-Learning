let str = 'Sharudeen'
let reverse = ''

for ( let i = str.length-1; i>=0; i--) {
    reverse += str[i]
    
}
console.log(reverse);



function revreseString(str){
    return str.split('').reverse().join('')
}

console.log(revreseString('Testleaf'));
