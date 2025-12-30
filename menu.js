var input = document.getElementById("input");
var btn = document.getElementById("btn");
var porComprar = document.getElementById("porComprar");
var comprado = document.getElementById("comprado");


var lista = JSON.parse(localStorage.getItem("lista")) || [];


function guardarLista() {
    localStorage.setItem("lista", JSON.stringify(lista));
}

function mostrarLista() {
    porComprar.innerHTML = "";
    comprado.innerHTML = "";

    for (var i = 0; i < lista.length; i++) {
        var li = document.createElement("li");
        li.innerText = lista[i].nombre;

        li.onclick = function () {
            var index = this.getAttribute("data-index");

            if (lista[index].estado === "porComprar") {
                lista[index].estado = "comprado";
            } else {
                lista[index].estado = "porComprar";
            }

            guardarLista();
            mostrarLista();
        };

        li.setAttribute("data-index", i);

        if (lista[i].estado === "porComprar") {
            porComprar.appendChild(li);
        } else {
            li.style.background = "green";
            comprado.appendChild(li);
        }
    }
}

btn.onclick = function () {
    if (input.value === "") return;

    lista.push({
        nombre: input.value,
        estado: "porComprar"
    });

    input.value = "";
    guardarLista();
    mostrarLista();
}

mostrarLista();
