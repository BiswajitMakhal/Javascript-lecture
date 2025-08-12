// let c = 12;
// console.log(c);


// {
//     var a = 15;
//     console.log(a);

// }
// console.log(a);

// function greet() {
//     var b = 26;
//     console.log(b);

// }
// --------------------------------------------------GLOBAL SCOPE---------------------------------------------------------------//
// let name = "biswa";

// ----------------------------------------------LOCAL SCOPE---------------------------------------------------------//
// function greet() {
//     let name = "biswa";
//     console.log(name);
// }
// greet();
// console.log();//NOT PRINT //
// -----------------------------------------------BLOCK SCOPE-------------------------------------------------------------------//
// {
//     let age = 26;
//     console.log(age);
// }
// console.log(age);//NOT PRINT//
// ----------------------------------------------FUNCTION SCOPE---------------------------------------------------------------//
// function chiku() {
//     var a = 26;
//     console.log(a);
// }
// chiku();
// ---------------------------------------------------FUNCTION WITH BLOCK-scope----------------------------------------------------//
// function funcBlock() {
//     let b = 69;
//     console.log(b);
//     {
//         const c = 69;
//         console.log(c);
//     }
//     console.log(c);//NOT PRINTED//
// }
// funcBlock();

// function age() {
//     // const a = 25;
//     {
//         let b = 25;
//     }
//     console.log(b);

// }
// age();

{
    const name = "aniket"//local scope//
}
console.log(name);



