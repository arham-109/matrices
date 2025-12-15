function add() {

    let array_1 = []
    let array_2 = []

    array_1[0] = document.getElementById("matrix-1").value
    array_1[1] = document.getElementById("matrix-2").value
    array_1[2] = document.getElementById("matrix-3").value
    array_1[3] = document.getElementById("matrix-4").value
    array_2[0] = document.getElementById("matrix-5").value
    array_2[1] = document.getElementById("matrix-6").value
    array_2[2] = document.getElementById("matrix-7").value
    array_2[3] = document.getElementById("matrix-8").value

    let result = []
    result[0] = (Number(array_1[0]) + Number(array_2[0]))
    result[1] = (Number(array_1[1]) + Number(array_2[1]))
    result[2] = (Number(array_1[2]) + Number(array_2[2]))
    result[3] = (Number(array_1[3]) + Number(array_2[3]))

    document.getElementById("matrix-9").value = result[0]
    document.getElementById("matrix-10").value = result[1]
    document.getElementById("matrix-11").value = result[2]
    document.getElementById("matrix-12").value = result[3]

}



function Substract() {

    let array_1 = []
    let array_2 = []

    array_1[0] = document.getElementById("matrix-1").value
    array_1[1] = document.getElementById("matrix-2").value
    array_1[2] = document.getElementById("matrix-3").value
    array_1[3] = document.getElementById("matrix-4").value

    array_2[0] = document.getElementById("matrix-5").value
    array_2[1] = document.getElementById("matrix-6").value
    array_2[2] = document.getElementById("matrix-7").value
    array_2[3] = document.getElementById("matrix-8").value


    let result = []

    result[0] = (Number(array_1[0]) - Number(array_2[0]))
    result[1] = (Number(array_1[1]) - Number(array_2[1]))
    result[2] = (Number(array_1[2]) - Number(array_2[2]))
    result[3] = (Number(array_1[3]) - Number(array_2[3]))

    document.getElementById("matrix-9").value = result[0]
    document.getElementById("matrix-10").value = result[1]
    document.getElementById("matrix-11").value = result[2]
    document.getElementById("matrix-12").value = result[3]


}


function Multiply() {

    let array_1 = []
    let array_2 = []


    array_1[0] = document.getElementById("matrix-1").value
    array_1[1] = document.getElementById("matrix-2").value
    array_1[2] = document.getElementById("matrix-3").value
    array_1[3] = document.getElementById("matrix-4").value

    array_2[0] = document.getElementById("matrix-5").value
    array_2[1] = document.getElementById("matrix-6").value
    array_2[2] = document.getElementById("matrix-7").value
    array_2[3] = document.getElementById("matrix-8").value


    let result = []

    result[0] = (Number(array_1[0]) * Number(array_2[0]) + Number(array_1[1]) * Number(array_2[2]))
    result[1] = (Number(array_1[2]) * Number(array_2[0]) + Number(array_1[3]) * Number(array_2[2]))
    result[2] = (Number(array_1[0]) * Number(array_2[1]) + Number(array_1[1]) * Number(array_2[3]))
    result[3] = (Number(array_1[2]) * Number(array_2[1]) + Number(array_1[3]) * Number(array_2[3]))


    document.getElementById("matrix-9").value = result[0]
    document.getElementById("matrix-10").value = result[1]
    document.getElementById("matrix-11").value = result[2]
    document.getElementById("matrix-12").value = result[3]

}