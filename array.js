
// //PUSH//
// let a = [1, 2, 3, 4, 5, 6, 7];
// a.push(13, 19, 60);
// console.log(a);

//POP//
// let a = [1, 2, 3, 4, 5, 6, 7]
// a.pop();
// console.log(a);

//UNSHIFT//
// const a = [1, 2, 3, 4, 5]
// a.unshift(6);
// console.log(a);

//SHIFT//
// let a = [1, 2, 3, 4, 5];
// a.shift();
// console.log(a);

//SLICE//
// let a = ["cherry", "banana", "apple", "mango"];
// let b = a.slice(0, 1);
// let c = a.slice(2, 4);
// console.log(b + "," + c);

// let a = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
// let b = a.slice(0, 2);
// let c = a.slice(2, 4);
// let d = a.slice(4, 6);
// let e = a.slice(6, 8);
// let f = a.slice(8, 10);

// console.log(b);
// console.log(c);
// console.log(d);
// console.log(e);
// console.log(f);

//SPLICE//
// let a = [1, 2, 3, 4, 5, 6, 7, 8];//add//
// a.splice(3, 0, "op");
// console.log(a);

// a.splice(3, 1);//remove4//
// console.log(a);

// a.splice(3, 1, "op"); //4 replace to the"op"//
// console.log(a);

//REDUCE//

// Higher order function

// function parent(item) {
//     return `Hello Parent  ${item}`;
// }
// function child(item) {
//     return item;
// }
// console.log(parent(child(12)));


// Reduce (there are 3 syntax to declare resuce )

// first syntax(fat-arrow) ->
// let a = [1, 2, 3, 4, 5, 6, 7, 8, 9]
// let b = a.reduce((acc, cur) => acc + cur)
// console.log(b);

// second syntax

// let a = [1, 2, 3, 4, 5, 6, 7];

// let b = a.reduce(function(acc, cur) {
//   return acc + cur;
// });

// console.log(b);

// let a = [1, 2, 3, 4, 5, 6, 7];

// function hello(acc, cur) {
//   return acc + cur;
// }
// let b = a.reduce(hello);

// console.log(b);

// let a = [1, 2, 3, 4, 5, 6, 7];

// let hello = (acc, cur) => {
//   return acc + cur;
// };
// let b = a.reduce(hello);

// console.log(b);




// let b = a.reduce((acc, cur) => {
//     if(!acc.includes(cur)){
//         acc.push(cur)
//     }
//     return acc
// }, []);

// console.log(b)

// let y="sdcvbnm"

// let u=y.includes("s")
// console.log(u)

// let a=13

// if(a==12){
//     console.log(true)
// }else{
//     console.log(false)
// }



// Home-Task->

// let a = [1, 2, 2, 2, 3, 4, 5, 6, 7, 8]

// outPut: -{ 1: 1, 2: 3, 3: 1, 4: 1, 5: 1, 6: 1, 7: 1, 8: 1 }


// Object ->
// let a={
//     name:"nill",
//     address:"jhggj"
// }

// console.log(a.name)

// let a = [1, 2, 2, 2, 3, 4, 5, 6, 7, 8];

// let hello = (acc, curr) => {
//     acc[curr] = (acc[curr] || 0) + 1;
//     return acc;
// };
// let b = a.reduce(hello, {});
// console.log(b);

//Search on the internet(chatgpt):
// let count = a.reduce(function (acc, currentValue) {

//     if (acc[currentValue]) {
//         acc[currentValue] += 1;
//     } else {
//         acc[currentValue] = 1;
//     }
//     return acc;
// }, {});

// console.log(count);

// let a = [1, 2, 3, 4, 5, 6];
// for (let i = 0; i < a.length; i++) {
//     console.log(a[i] * 2)
// }

// let a = ["Apple", "Banana", "Cherry"];
// let b = a.reduce((acc, curr) => {
//     acc[curr] = curr.length;
//     console.log(acc[curr]);
//     return acc;
// }, {});
// console.log(b);

// CONCAT//
// let a = [[1, 2], [3, 4], [5]];
// let b = a.reduce((acc, cur) => acc.concat(cur), []);
// console.log(b);

//EXAMPLE//
// let n = [12, 3];
// let m = [5, 6];
// let c = n.concat(m);
// console.log(c);

// let a = ["h", "k", "o", "p"];
// let b = a.reduce((acc, cur) => acc + cur);
// console.log(b);

// let a = [12, 3, 56, 34];
// let b = a.reduce((acc, cur) => Math.max(acc, cur));
// console.log(b);





















