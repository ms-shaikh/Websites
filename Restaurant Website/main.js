function changeBorderColor(button) {
    const buttons = document.querySelectorAll('.filter_btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
}
const menu_item=document.querySelectorAll('.items')
const breakfast=document.querySelectorAll('.Breakfast')
const lunch=document.querySelectorAll('.Lunch')
const dinner=document.querySelectorAll('.Dinner')

function hide_menu_item() {
    for (var i = 0; i < breakfast.length; i++) {
        breakfast[i].classList.add('hide');
    }
    for (var i = 0; i < lunch.length; i++) {
        lunch[i].classList.add('hide');
    }
    for (var i = 0; i < dinner.length; i++) {
        dinner[i].classList.add('hide');
    }
}

function show_breakfast() {
    hide_menu_item();
    for (var i = 0; i < breakfast.length; i++) {
        breakfast[i].classList.remove('hide');
    }
}

function show_lunch() {
     hide_menu_item();
    for (var i = 0; i < lunch.length; i++) {
        lunch[i].classList.remove('hide');
    }
}

function show_dinner() {
     hide_menu_item();
    for (var i = 0; i < dinner.length; i++) {
        dinner[i].classList.remove('hide');
    }
}

function submitForm(event) {
    const name = document.getElementById('user_name').value;
    alert(`Thank you, ${name}! Your table has been reserved successfully.`);
    document.getElementById('reservation_form').reset();
}

