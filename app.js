//Declarar elementos en js
let inputMonto = document.getElementById('monto-cuenta')
let inputPorcentaje = document.getElementById('porcentaje')
let calculadora = document.getElementById('calculadora-propina')




calculadora.addEventListener('submit',calcular)

function calcular(e){
    //Obtener valores de los input
    let montoTotal = parseFloat(inputMonto.value)
    let porcentaje = parseFloat(inputPorcentaje.value)



    e.preventDefault()//Para que los datos no se envien a ningun servidor ya que estoy utilizando un submit
    let propina = montoTotal * (porcentaje/100) // calcular propina
    let totalPagar = montoTotal + propina
    console.log(totalPagar)


    //Actualizar tabla con los valores del monto total , porcentaje % y total a pagar
    let montoTotalTabla = document.getElementById('monto-total-tabla')
    montoTotalTabla.innerText = montoTotal + " $"

    let porcentajeTabla = document.getElementById('porcentaje-tabla')
    porcentajeTabla.innerText = porcentaje + " %"

    let propinaTabla = document.getElementById('propina-tabla')
    propinaTabla.innerHTML = propina + " +"

    let totalPagarTabla = document.getElementById('total-a-pagar-tabla')
    totalPagarTabla.innerText = totalPagar + " $"
}
