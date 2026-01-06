// script.js

let userId = 1;
let submit_btn = document.querySelector('.submit_btn');
let check_info = document.querySelector('.check_info');

// let log_List = [];

//clicking on submit button temporary...
submit_btn.addEventListener('click', () => {
    //  storing user data;
    let userData = {
        user_id: userId++,
        user_name: document.querySelector('.user_name').value,
        user_gmail: document.querySelector('.user_Gmail').value,
        user_age: parseInt(document.querySelector('.user_age').value),
        user_desig: document.querySelector('.user_desig').value,
        user_login_date: new Date().toLocaleDateString(),
    }

    // log_List.push(userData);

    //show name
    let item1 = document.querySelector('.show_name');
    item1.innerText = `Name: ${userData.user_name}`;

    //show Gmail address
    let item2 = document.querySelector('.show_Gmail');
    item2.innerText = `Gamil: ${userData.user_gmail}`;

    //show age
    let item3 = document.querySelector('.show_age');
    item3.innerText = `Age: ${userData.user_age}`;

    //show designation
    let item4 = document.querySelector('.show_desig');
    item4.innerText = `Designation: ${userData.user_desig}`;

    check_info.style.display = 'flex';

});
