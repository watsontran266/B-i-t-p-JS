document.getElementById("btn-salary").addEventListener("click",() => {
    let luong =  Number(document.getElementById("input-salary").value)
    let ngayDiLam =  Number(document.getElementById("input-dayswork").value)

    let tienLuong = luong * ngayDiLam
    let result = document.getElementById("result-salary")
    result.innerText =`
    tiền lương: ${tienLuong}
    `
    
})