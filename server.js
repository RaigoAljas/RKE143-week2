//let userName = 'Harry';
//console.log(userName)
//const userName = 'Harry';
//let age = 11;
//if(age < 11) {
//    console.log(`${userName}, you are too young to become a wizard. `);
//}
//else if (age > 11){
//    console.log(`Have you missed your letter from Hogwarts, ${username} `);
//}
//else {
//    console.log(`Congratulations, ${userName}! You are a wizard now! `);
//}

//const userName = 'Harry';
//let age = 11;
//const isWizard = false;

//&& - AND

//if(userName === 'Harry' && age === 11 && isWizard === true) {
//    console.log(`${userName}, here is your letter from Hogwarts.`)
//} else {
//    console.log(`you are not a wizard, ${userName}. Here is your Amazon package. `);
//}

// || - or
//! - not
//const userName = 'Harry';
//let age = 11;
//const isWizard = true;
//if(userName !== 'Harry' || age !== 11 || isWizard !== true){
//    console.log(`You are not a wizard, ${userName}. here is your Amazon package.`);
//} else {
//    console.log (`${userName}, here is your letter from Hogwarts.`);
//}
//const userName = 'Harry';
//let age = 11;
//const isWizard = true;

//i++ ==> i = i + 1
//for(let i = 0; i < 5; i++){
//    console.log(`${i+ 1} I am a wizard now! Hurray!`);
//}

//DRY - DON NOT REPEAT YOURSELF
const userName = 'Harry';
let friends = ['Ron', 'Hermione', 'Hedwig'];
friends.push('Draco');

//let numberOfFriends = friends.length;
console.log(`${userName} has got ${friends.length} friends.`);


for(let i = 0; i < friends.length; i++){

    if(friends[i] === 'Draco'){
        weAreNotFriends(friends[i]);
        continue;
    }
    friends[i] = friends[i] + '*';
    greeting(friends[i]);
    //console.log(`${i + 1}. ${friends[i]}`);
}

//friends.forEach(friend => {
//    friend = friend + '*';
//    console.log(friend);
//});

friends.forEach(friend=> {
    console.log(friend);
});

function greeting(friendsName) {
    console.log(`Hello, ${friendsName}!`);
}
function weAreNotFriends(enemyName) {
    console.log(`Go away! ${enemyName}! We are not friends!`);
}