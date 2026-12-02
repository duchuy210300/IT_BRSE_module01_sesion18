let it = [
    { name: "HTML", complete: false },
    { name: "CSS", complete: false },
    { name: "Basic of javascript", complete: false },
    { name: "Node package Manager (npm)", complete: false },
    { name: "Git", complete: false }
];
console.log(it);
while (true) {
    let chose = prompt(`
        "C: Thêm khóa học mới"
        "R: Xem danh sách khóa học"
        "U: Sửa khóa học"
        "D: Xóa khóa học"
        "E: thoát`);
    if(chose === null){
        break;
    }
    chose = chose.trim().toUpperCase();
switch (chose) {
    case "C":
        let name = prompt("Nhập tên khóa học muốn thêm vào");
        if(name === null || name.trim() === ""){
            alert("Tên khóa học không đucoowj để trống")
            break;
        }
        let complete = confirm("Hiện trạng khóa học hiện tại\n"+"Nhấn ok nếu đã hoàn thành\n" + "cancel nếu khóa học chưa hoàn thành");
        it.push({
            name: name.trim(),
            complete : complete
        })
        showIt();
        break;
    
    case "R":
        showIt();
        break;
    
    case "U":
        let update = parseInt(+prompt("Nhập vị trí khóa học cần sửa"));
        if( update === 0){
            alert("Vui lòng không để trống");
            break;
        }
        if(update < 1 || update > it.length){
            alert("Vị trí khóa học không tồn tại");
            break;
        };
        let newName = prompt("Nhập tên mới cho khóa học");
        if(newName === null || newName.trim() === ""){
            alert("Tên khóa học không đucoowj để trống")
            break;
        }
        let completeForNewName = confirm("Hiện trạng khóa học hiện tại\n"+"Nhấn ok nếu đã hoàn thành\n" + "cancel nếu khóa học chưa hoàn thành");
        it[update - 1].name = newName.trim();
        it[update - 1].complete = completeForNewName;

        showIt();
        break;
    
    case "D": 
    let delate = parseInt(+prompt("Nhập vị trí khóa học cần xóa"));
        if( delate === 0){
            alert("Vui lòng không để trống");
            break;
        }
        if(delate < 1 || delate > it.length){
            alert("Vị trí khóa học không tồn tại");
            break;
        };
        it.splice(delate - 1, 1);
        showIt()    

          break;
    
    case "E":
        
        break;    
            
     default:
        alert("Xin Nhập lại C-R-U-D hoặc E")
        break;
}
    if(chose === "E"){
        alert("Cảm ơn bạn đã đến với Rikkei Academy");
        break;
    }
};
function showIt(){
    let read =`Các khóa học hiện có\n\n `;
        for(let i = 0; i < it.length; i++){
            read += `${i + 1} là ${it[i].name}\n`;
            read += `Complete : ${it[i].complete}\n\n`;
        }
        alert(read)
}