const diaginalInputP = document.getElementById('diagonalValueP')
const diaginalInputQ = document.getElementById('diagonalValueQ')
const calcBtnButton = document.getElementById('calcBtn')

const rhombusAreaDisplay = document.getElementById('rhombusArea')

const calcArea = () => {
    let p = Number(diaginalInputP.value)
    let q = Number(diaginalInputQ.value)
    let answer = (p * q) / 2
    console.log(answer);

    rhombusAreaDisplay.innerHTML = (answer);
}