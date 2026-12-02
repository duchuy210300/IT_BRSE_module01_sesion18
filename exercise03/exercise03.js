let jops = [
    { name: "Xin việc ở Google", complete: true },
    { name: "Mua biệt thự", complete: true },
    { name: "Cưới vợ", complete: false },
    { name: "Mua xe hơi", complete: false },
    { name: "Sinh con", complete: false },
    { name: "Đi du lịch vòng quanh thế giới", complete: false }
];

let form = document.querySelector(".form");
let input = document.querySelector(".title");
let list = document.querySelector(".list");

// R — Hiển thị danh sách
function showJops() {
    list.replaceChildren();

    for (let i = 0; i < jops.length; i++) {
        let jop = jops[i];

        let li = document.createElement("li");
        li.className = "jop";

        if (jop.complete) {
            li.classList.add("done");
        }

        // Đánh dấu hoàn thành
        let checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = jop.complete;
        checkbox.setAttribute("aria-label", "Hoàn thành " + jop.name);

        checkbox.addEventListener("change", function () {
            jop.complete = checkbox.checked;
            li.classList.toggle("done", jop.complete);
        });

        let name = document.createElement("span");
        name.className = "jop-name";
        name.textContent = jop.name;

        // U — Sửa công việc
        let editButton = document.createElement("button");
        editButton.className = "edit";
        editButton.textContent = "Sửa";

        editButton.addEventListener("click", function () {
            let newName = prompt("Nhập tên công việc mới:", jop.name);

            if (newName === null) {
                return;
            }

            if (newName.trim() === "") {
                alert("Tên công việc không được để trống");
                return;
            }

            jop.name = newName.trim();
            showJops();
        });

        // D — Xóa công việc
        let deleteButton = document.createElement("button");
        deleteButton.className = "delete";
        deleteButton.textContent = "Xóa";

        deleteButton.addEventListener("click", function () {
            jops.splice(i, 1);
            showJops();
        });

        li.append(checkbox, name, editButton, deleteButton);
        list.append(li);
    }
}

// C — Thêm công việc
form.addEventListener("submit", function (event) {
    event.preventDefault();

    let name = input.value.trim();

    if (name === "") {
        alert("Vui lòng nhập tên công việc");
        return;
    }

    jops.push({
        name: name,
        complete: false
    });

    input.value = "";
    input.focus();
    showJops();
});

showJops();