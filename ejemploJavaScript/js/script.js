
const boton = document.getElementById("boton");
const inputBoton = document.getElementById("inputBoton");

const myStyle = 'color: red;'


boton.addEventListener("click", function(event){
    event.preventDefault();
    sameAction();
});
inputBoton.addEventListener("click", function(){
    sameAction();
});

function sameAction(){
    txtName = document.getElementById('name').value;

    alert(`Botón presionado!`);

    createList(txtNameVal);
}
function createList(name) {
    list = document.getElementById(`lista`);
    for (n=1; n<=10; n++) {
        console.log(`Item #${n}: ${name}`);

        strList = (`<li style="${(n % 2 == 0 ? myStyle : '')}>Item #${n} : ${name}</li>`)
        list.innerHTML = list.innerHTML + strList;
    }
}