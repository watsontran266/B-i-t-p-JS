document.getElementById("btn-avg").addEventListener("click",() => {
    let so1 =  Number(document.getElementById("input-numb1").value)
    let so2 =  Number(document.getElementById("input-numb2").value)
    let so3 =  Number(document.getElementById("input-numb3").value)
    let so4 =  Number(document.getElementById("input-numb4").value)
    let so5 =  Number(document.getElementById("input-numb5").value)

    let trungBinh= (so1 + so2 + so3 + so4 + so5)/5
    let result = document.getElementById("result-avg")
    result.innerText =`
    Giá trị trung bình là: ${trungBinh}
    `
})