const students = [
    { id: "1", name: "Nguyễn Văn A", mathScore: 5, literatureScore: 10, englishScore: 0, averageScore: 5 },
    { id: "2", name: "Lê Thị B", mathScore: 6, literatureScore: 8, englishScore: 7, averageScore: 7 },
    { id: "3", name: "Trần Văn C", mathScore: 10, literatureScore: 9, englishScore: 2, averageScore: 7 },
    { id: "4", name: "Phạm Văn D", mathScore: 7, literatureScore: 8, englishScore: 9, averageScore: 8 },
    { id: "5", name: "Tạ Văn E", mathScore: 9, literatureScore: 9, englishScore: 9, averageScore: 9 },
];

let choice;

const createStudent = () => {
    let id;
    while (true) {
        id = prompt("Nhập id sinh viên: ");
        if (!id || id.trim() === "") {
            alert("ID không được để trống");
            continue;
        }
        let checkId = students.some(student => student.id === id)
        if (checkId) {
            alert("ID đã tồn tại, vui lòng chọn ID khác.");
            continue;
        }
        break;
    }

    let name;
    while (true) {
        name = prompt("Nhập tên sinh viên muốn thêm: ");
        if (!name || name.trim() === "") {
            alert("Tên sinh viên không được để trống.");
            continue;
        }
        break;
    }

    let mathScore, literatureScore, englishScore;
    const inputScore = (subject) => {
        while (true) {
            let score = +prompt(`Nhập điểm ${subject} của sinh viên: `);
            if (isNaN(score) || score < 0 || score > 10) {
                alert("Điểm các môn phải là số từ 0 đến 10.");
                continue;
            }
            return score;
        }
    }

    mathScore = inputScore("toán");
    literatureScore = inputScore("văn");
    englishScore = inputScore("tiếng anh");

    let averageScore = (mathScore + literatureScore + englishScore) / 3;

    const newStudent = { id, name, mathScore, literatureScore, englishScore, averageScore };
    students.push(newStudent);
    alert(`Đã thêm sinh viên: ${newStudent.name}`);
}

const deletedStudent = () => {
    let deletedId = prompt("Nhập ID cần xóa: ");
    const indexStudent = students.findIndex((student) => student.id === deletedId);
    if (indexStudent !== -1) {
        let sure = confirm(`Bạn có chắc chắn muốn xóa sinh viên ${deletedId} không?`)
        if (sure) {
            students.splice(indexStudent, 1);
            alert("Xóa sinh viên thành công!");
        } else {
            alert("Hủy xóa sinh viên!");
        }
    } else {
        alert("Mã sinh viên không tồn tại");
    }
}

const listStudent = (data = students) => {
    console.table(data);
    alert("Đã hiển thị trong console trình duyệt");
}

const updateStudents = () => {
    let updateId = prompt("Nhập ID sinh viên bạn muốn cập nhật:");
    let student = students.find(s => s.id === updateId);

    if (!student) {
        alert("Mã sinh viên không tồn tại!");
        return;
    }

    while (true) {
        let newName = prompt("Nhập tên mới:", student.name);
        if (!newName || newName.trim() === "") {
            alert("Tên sinh viên không được để trống.");
            continue;
        }
        student.name = newName;
        break;
    }

    const updateScore = (currentScore, subject) => {
        while (true) {
            let score = +prompt(`Nhập điểm ${subject} mới:`, currentScore);
            if (isNaN(score) || score < 0 || score > 10) {
                alert("Điểm không hợp lệ!");
                continue;
            }
            return score;
        }
    }

    student.mathScore = updateScore(student.mathScore, "toán");
    student.literatureScore = updateScore(student.literatureScore, "văn");
    student.englishScore = updateScore(student.englishScore, "tiếng anh");
    student.averageScore = (student.mathScore + student.literatureScore + student.englishScore) / 3;

    alert(`Đã cập nhật sinh viên: ${student.name}`);
}

const findStudent = () => {
    let select = +prompt("1. Tìm theo tên\n2. Tìm theo mã sinh viên");
    if (select === 1) {
        let keyword = prompt("Nhập tên hoặc từ khóa cần tìm:").toLowerCase();
        let results = students.filter(s => s.name.toLowerCase().includes(keyword));
        results.length > 0 ? console.table(results) : alert("Không tìm thấy sinh viên nào.");
    } else if (select === 2) {
        let findId = prompt("Nhập mã sinh viên cần tìm:");
        let result = students.find(s => s.id === findId);
        result ? console.table([result]) : alert("Mã sinh viên không tồn tại.");
    } else {
        alert("Lựa chọn không hợp lệ!");
    }
}

const classifyStudent = () => {
    let rank = prompt("Nhập loại học lực muốn lọc (Giỏi, Khá, Trung Bình):");
    let filtered = [];
    if (rank === "Giỏi") {
        filtered = students.filter(s => s.averageScore >= 8);
    } else if (rank === "Khá") {
        filtered = students.filter(s => s.averageScore >= 6.5 && s.averageScore < 8);
    } else if (rank === "Trung Bình") {
        filtered = students.filter(s => s.averageScore < 6.5);
    } else {
        alert("Học lực không hợp lệ!");
        return;
    }
    filtered.length > 0 ? console.table(filtered) : alert("Không có sinh viên thuộc loại này.");
}

const avrClass = () => {
    if (students.length === 0) return alert("Danh sách trống!");
    let total = students.reduce((sum, s) => sum + s.averageScore, 0);
    let avg = total / students.length;
    alert(`Điểm trung bình của cả lớp là: ${avg.toFixed(2)}`);
}

const sortStudent = () => {
    let choice1 = +prompt("1. Tăng dần\n2. Giảm dần");
    if (choice1 === 1) {
        students.sort((a, b) => a.averageScore - b.averageScore);
    } else if (choice1 === 2) {
        students.sort((a, b) => b.averageScore - a.averageScore);
    }
    listStudent();
}


do {
    choice = +prompt(`
        ==== QUẢN LÝ SINH VIÊN ===
        1. Thêm sinh viên
        2. Xóa sinh viên
        3. Hiển thị danh sách sinh viên
        4. Cập nhật thông tin sinh viên
        5. Tìm sinh viên
        6. Phân loại sinh viên
        7. Tính điểm trung bình của cả lớp
        8. Sắp xếp sinh viên theo điểm trung bình
        9. Tìm kiếm sinh viên theo khoảng điểm
        10. Thoát
        Vui lòng nhập lựa chọn (1-10):`);

    switch (choice) {
        case 1: 
            createStudent(); 
            break;
        case 2: 
            deletedStudent(); 
            break;
        case 3: 
            listStudent(); 
            break;
        case 4: 
            updateStudents(); 
            break;
        case 5: 
            findStudent(); 
            break;
        case 6: 
            classifyStudent(); 
            break;
        case 7: 
            avrClass(); 
            break;
        case 8: 
            sortStudent(); 
            break;
        case 9: 
            findByRange(); 
            break;
        case 10: 
            break;
        case 0:
            alert("Thoát chương trình.");
            break;
        default:
            alert("Lựa chọn không hợp lệ!");
            break;
    }
} while (choice !== 0);