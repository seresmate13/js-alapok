"use strict";

// console.log("Sikeres összekötés ✅");

// Alapvető perátorok;

// const now = 2026;
// const eletkorDavid = now - 2009;
// const eletkorTalaber = now - 2009;

// console.log(eletkorDavid);
// console.log(eletkorTalaber);

// console.log(eletkorDavid *2, eletkorTalaber / 10, 2 ** 3);
 
// const vezetekNev = "Bellai";
// const keresztNev = "Talabér";
// console.log(vezetekNev + " " +keresztNev);

// //Érték adás lehetőségei;

// let x = 10 + 5;

// x = x + 10;

// x += 10;
// x *= 4;

// x ++;
// x --;

// console.log(x);

//Összehasonlító operátorok;

// console.log(eletkorDavid >= eletkorTalaber);

// const keresztNev = "Balázs";
// const foglalkozasSzeretne = "kezdő programozó";
// const foglalkozasMarad = "kezdő kábeldugdosó";
// const szuletesiEv = 2009;
// const ev = 2026;

// const balazs = keresztNev + " vagyok, " + (ev - szuletesiEv) + " éves, " + foglalkozasSzeretne + " szeretnék lenni!";
// console.log(balazs);

// const balazsUj = `${keresztNev}n vagyok, ${ev-szuletesiEv} éves, ${foglalkozasSzeretne} szeretnék lenni de, ${foglalkozasMarad} maradok`;
// console.log(balazsUj);
// console.log("Talabér vagyok\n\haladó programozó.");
// console.log(`Talabér vagyok
// haladó programozó`);

// const kor = 16;
// const elegIdos = kor >=18;

// if (elegIdos){
//     console.log(`Teofil ihat bort.🍷`);
// }
// else {
//     const evekHatra = 18- kor;
//     console.log(`Teofil nem ❌ ihat bort 🍷, várnia kell ${evekHatra} évet. ⌛`)
// };

// const szuletesiEv = 2002;
// let szazad;

// if(szuletesiEv <= 2000){
//     szazad = 20;
//     console.log(`${szazad} században születtél.`);
// }
// else{
//     szazad = 21;
//     console.log(`${szazad} században születtél.`);
// };

// console.log(szazad);

// const kor = 18;

// if (kor === 18) console.log("Most lettél nagykorú.");

// console.log(18 === 18);
// console.log(18 == 18);
// console.log(18 === "18");
// console.log(18 == "18");

// const kedvenc = Number(prompt("Mi a kedvnec számod?"));
// console.log(kedvenc, typeof kedvenc);

// if (kedvenc === 23){
//     console.log("A 23 egy nagyszerű szám.");
// }
// else if (kedvenc === 7 ){
//     console.log("A 7 id egy jó szám.");
// }
// else if (kedvenc === 27){
//     console.log("A 27 a legjobb szám.");
// }
// else{
//     console.log("Más számot válazstottál.");
// };

// if (kedvenc !== 27){
//     console.log("Nem értem miért nem 27-et választottál");
// };

// const age = 16;
// const a = age >= 20;
// const b = age < 30;

// console.log(a);
// console.log(b);

// Logikai operátorok;

// console.log(!a);
// console.log(a && b);
// console.log(a || b);
// console.log(!a && b);
// console.log(a && !b);

// const hasDriverLicence = true;
// const hasGoodVision = true;
// const isTired = false; 

// const shouldDrive = hasDriverLicence && hasGoodVision && !isTired;
// if (shouldDrive){
//     console.log("Te vezethetsz.");
// } else{
//     console.log("Neked nem kellene vezetned.");
// };

// let hasDriversLicence = false;
// const passTest = true;

// if (passTest){
//     hasDriversLicence = true;
// };

// if (hasDriversLicence){
//     console.log(`Vezethetek.`);
// };

// const interface = `hangkártya`;
// const if = `hangkártya`;
// const private = 23;

// function logger(){
//     console.log(`A nevem talabér`);
// };

// logger();
// logger();
// logger();

// függvények

// function fruitProcessor(apples,oranges){
//     // console.log(apples,oranges);
//     const juice = `Gyümölcslé ${apples} db almából ${oranges} db narancsból`;
//     return juice;
// };

// const applejuice = fruitProcessor(5,0);
// console.log(applejuice);

// const appleOrangeJuice = fruitProcessor(2,4);
// console.log(appleOrangeJuice);

// console.log(calage1(2009));


// //FÜGGVÉNYDEKRALÁCIÓ
// function calage1(birthday){
//     return 2026 - birthday;
// };

// const age1 = calage1(2009);
// console.log(age1);

// //FÜGGVÉNYKIFEJEZÉS
// const calcAge2 = function(birthdayYear){
//     return 2026 - birthdayYear;
// };

// const age2 = calcAge2(2009);
// console.log(age2);

// // NYÍLFÜGGVÉNYEK

// const calcAge3 = birthYear => 2026 - birthYear;

// const age3 = calcAge3(1999);
// console.log(age3);

// const yearsUntilRetirement = birthYear => {
//     const age = 2026 - birthYear;
//     const retirement = 65 - age;
//     return retirement;
// };

// console.log(yearsUntilRetirement(2009));

// const yearsUntilRetirement = (birthYear,firstName) => {
//     const age = 2026 - birthYear;
//     const retirement = 65 - age;
//     return `${firstName} ${retirement} év múlva mehet nyudíjba`;
// };
// console.log(yearsUntilRetirement(2009,"Máté"));

// function multiplyByFour(fruit){
//     return fruit * 4;
// };

// function fruitProcessor(apples,oranges){
//     const applepieces = multiplyByFour(apples);
//     const orangepieces = multiplyByFour(oranges);
//     const juice = `Gyümölcslé ${applepieces} almadarabból és ${orangepieces} narancsdarabból`;
//     return juice;
// };

// console.log(fruitProcessor(2,3));

// const calcAge = function(birthYear){
//     return 2026 - birthYear;
// }

// const yearsUntilRetirement = (birthYear,firstName) => {
//     const age = 2026 - birthYear;
//     const retirement = 65 - age;
//     if (retirement > 0){
//         console.log( `${firstName} ${retirement} év múlva mehet nyudíjba`);
//         return retirement;
//     } else {
//         console.log( `${firstName} már nyudíjba ment`);
//         return -1;
//     }
// };

// console.log(yearsUntilRetirement(2009,"Máté"));
// console.log(yearsUntilRetirement(1960,"Máté"));

// const friends = [`Talabér`,`Tekla`,`Tóbiás`,`Frédi`,`Balázs`,`Teofil`];
// console.log(friends);

// console.log(friends[2]);
// console.log(friends.length);
// console.log(friends[friends.length - 1]);

// friends[2] = "Olivér";
// console.log(friends);

// const firstName = "János";
// const janos = [firstName, "Kovács" , 1991, "Kábeldugdosó", friends, ];
// console.log(janos);

// console.log(janos[janos.length -1].length);

// const calAge = function(BirthYear){
//     return 2026 - BirthYear;
// };

// const years = [1987,1967,2009,2020,2011,2027];

// console.log(calAge(years));

// console.log(calAge(years[years.length - 1]));

// const friends = [`Talabér`,`Tekla`,`Tóbiás`];
// console.log(friends);

// const newLenght = friends.push("Martin");
// console.log(friends);
// console.log(newLenght);

// const newLenght2 = friends.unshift("Zsombor");
// console.log(friends);
// console.log(newLenght2);

// const popped = friends.pop();
// console.log(popped);
// console.log(friends);

// const shifted = friends.shift();
// console.log(shifted);
// console.log(friends);

// console.log(friends.indexOf("Tóbiás"));
// console.log(friends.indexOf("Dávid"));

// console.log(friends.includes("Tekla"));

// const nev = "Talabér";

// if (friends.includes(nev)){
//     console.log(`A ${nev} szerepel a tömbbe, és az ${friends.indexOf(nev)}. indexen.`);
// }
// else{
//     console.log(`A ${nev} nem szerepel a tömbbe.`);
// };

// const Janos = {
//     firstName : 'János',
//     lastName : 'Kovács',
//     age : 2027 - 1991,
//     job : 'Kábeldugdosó',
//     friends : ['Csaszi', 'Balázs','Dávid','SAEH'],
//     hasDriverLicence : true
// };

// console.log(Janos);
// console.log(Janos.lastName);

// const nameKey = 'Name';
// console.log(Janos['last' + nameKey]);
// console.log(Janos['first' + nameKey]);

// console.log(Janos[`first${nameKey}`]);

// const intrestedIn = prompt('Mit szeretnál tudni Jánosról?');

// if(Janos[intrestedIn]){
//     console.log(Janos[intrestedIn]);
// }
// else{
//     console.log('Hibás érték.')
// };
// // console.log(intrestedIn);

// Janos.location = "Ecsegfalva";
// Janos['X'] = "@janoskovacs";


// console.log(Janos.location)
// console.log(Janos.X)

// const Janos = {
//     firstName : 'János',
//     lastName : 'Kovács',
//     birthyear : 1991,
//     job : 'Kábeldugdosó',
//     friends : ['Csaszi', 'Balázs','Dávid','SAEH'],
//     hasDriverLicence : true,
//     calcAge: function(){
//         // console.log(this)
//         this.age = 2037 - this.birthyear;
//         return this.age;
//     };
// };

// console.log(Janos.age);
// console.log(Janos.calcAge());
// console.log(Janos.age);

// for(let rep = 4; rep <= 10; rep++){
//     console.log(`Edzés gyakorlat -${rep}. ismétlés`);
// };

const janosArray = [
    'János',
    'Kovács',
    2026 - 1991,
    'Kábeldugdosó',
    ['Michael', 'Peter', 'Steven']
  ];

// for (let i = 0; i < janosArray.length; i++){
//     console.log(`${janosArray[i]}`);
// };

// const types = [];

// for (let i = 0; i < janosArray.length; i++ ){
//     console.log(janosArray[i],typeof janosArray[i]);
//     types[i] = typeof janosArray[i];
// };

// console.log(`--- csak szöveg ---`);

// for (let i = 0;i< janosArray.length;i++){
//     if(typeof janosArray[i] !== 'string')continue;
    
//     console.log(janosArray[i], typeof janosArray[i]);
// };

// for (let i = janosArray.lenght - 1; i >= 0 ; i--){
//   console.log(janosArray[i]);
//   console.log(i);
// };

// console.log(`Balázs lemegy edzeni.`)
// for (let ser = 1 ; ser <= 4; ser ++){
//   console.log(`Balázs gyarkolatának ${ser}. sorozata`);
//   for (let rep = 1; rep <= 6; rep ++){
//     console.log(`${rep}. imsétlés 🏋️‍♀️`)
//   };
// };

// let rep = 1;

// while ( rep <= 10){
//   console.log(rep)
//   rep ++;
// };

// let dice = (Math.trunc(Math.random() * 6 + 1));

// while (dice !== 6){
//   console.log(`Ezt dobtad ${dice}`);
//   dice = (Math.trunc(Math.random() * 6 + 1));

//   if (dice === 6 ){
//     console.log(`6-ost dobtál ügyes vagy, de vége a játénak:'(`)
//   }
// };

// const manoPluszRenszarvas = 180;
// const mikuRenszarvas = 260;
// const mikuMano = 140;

// const haromEgyutt = (manoPluszRenszarvas + mikuMano + mikuRenszarvas) / 2;

// const miku = haromEgyutt - manoPluszRenszarvas;
// const renszarvas = haromEgyutt - mikuMano;
// const mano = haromEgyutt - mikuRenszarvas;
// console.log(`Hárman együtt ${haromEgyutt}kg`)
// console.log(`Mikulás: ${miku}kg`)
// console.log(`Rénszarvas: ${renszarvas}kg`)
// console.log(`Manó: ${mano}kg`)

let osszesSzarvas = 1;

while(osszesSzarvas + 24 !== osszesSzarvas * 4){
  osszesSzarvas += 1
}

console.log(`${osszesSzarvas - 1} fekete orrú szarvas húzta a mikulás szánját.`)