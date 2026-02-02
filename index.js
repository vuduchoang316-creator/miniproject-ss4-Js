let acount = "";
let passWord = "";
let countError = 0;
let number = 3
let choice;
let loginSuccessfull = false;
let bookId;
let countEvenNumber = 0;
let countOddNumber = 0;
let totalCount = 0;
let row;
let collum;
let totalpriceUpdate = 0;
while ((passWord !== "12345" || acount !== "admin") && countError < 3) {
    acount = prompt("Tên tài khoản:");
    passWord = prompt("Mật Khẩu:");
    if (passWord !== "12345" && acount !== "admin") {
        countError++;
        number--;
        alert(` sai Tài khoản và sai Mật khẩu bạn còn ${number} lần thử lại`);
    } else if (passWord !== "12345") {
        countError++;
        number--;
        alert(` sai Mật khẩu bạn còn ${number} lần thử lại`);
    } else if (acount !== "admin") {
        countError++;
        number--;
        alert(` sai Tài khoản và  bạn còn ${number} lần thử lại`);
    }

    if (countError === 3) {
        alert("Tài khoản đã bị khóa do vượt quá số lần cho phép !!");
        break;
    } else if (passWord === "12345" && acount === "admin" && countError < 3) {
        alert("Đăng nhập thành công.");
        loginSuccessfull = true;
        break;
    }
}
if (loginSuccessfull) {
    while (choice !== 5) {
        choice = +prompt(`
        ---Menu chức năng---
        1.Phân loại mã số sách (Số nguyên chẵn/lẻ)
        2.Thiết kế bản đồ kho sách (Dạng lưới).
        3.Dự toán phí bảo trì sách theo năm.
        4.Tìm mã số sách may mắn (Số nguyên tố/Số đặc biệt).
        5.Thoát.
        Vui lòng nhập lựa chọn của bạn (1-5):
        `)
        switch (choice) {
            case 1:
                {
                    alert("Nhập các mã số sách(Nhập 0 để dừng lại):");
                    while (Number(bookId) !== 0 || isNaN(bookId) || isNumber(bookId)) {
                        bookId = prompt("Nhập mã sách:");
                        if (Number(bookId) === 0) {
                            alert("Đã phân loại xong! Xem kết quả lại Console(F12");
                            break;
                        } else if (isNaN(bookId)) {
                            alert("vui lòng nhập số nguyên hợp lệ!");
                        }
                        if (Number(bookId) % 2 === 0) {
                            countEvenNumber++;
                        } else {
                            countOddNumber++;
                        }
                    }
                    totalCount = countEvenNumber + countOddNumber;
                    console.log("---Kết quả phân loại sách---");
                    console.log(`Tổng số lượng mã sách đã nhập: ${totalCount}`);
                    console.log(`số là số chẵn (Sách khoa học): ${countEvenNumber}`);
                    console.log(`số là số lẻ (Sách nghệ thuật): ${countOddNumber}`);
                    break;
                }

            case 2:
                {
                    row = +prompt("Nhập số hàng của kho:");
                    collum = +prompt("Nhập số cột của kho:");
                    alert("Đã in bản đồ kho ra Console(F12)");
                    if (row <= 0 && collum <= 0) {
                        alert("Hàng và cột phải là số dương");
                        break;
                    }
                    for (let i = 1; i <= row; i++) {
                        let string = "";
                        for (let j = 1; j <= collum; j++) {
                            if (i === j) {
                                string += `[${i}-${j}](Kệ ưu tiên)`;
                            } else {
                                string += `[${i}-${j}]`;
                            }
                        }
                        console.log(string);
                    }
                    break;
                }

            case 3:
                {
                    let bookQuantity = +prompt("Nhập số lượng sách hiện có:");
                    let priceUpdate = +prompt("Nhập phí bảo trì cho 1 cuốn(VNĐ): ");
                    let predictedYear = +prompt("Nhập số năm dự đoán:");
                    let totalpriceUpdate = 0;
                    totalpriceUpdate = priceUpdate * predictedYear;
                    if (isNaN(bookQuantity) || isNaN(predictedYear) || isNaN(priceUpdate)) {
                        alert("Dữ liệu nhập vào phải là số!");
                        break;
                    } else {
                        console.log(``);
                        
                        for (let i = 1; i <= predictedYear; i++) {
                            console.log(`Năm ${i}: ${totalpriceUpdate}VNĐ (đơn giá:${priceUpdate}/cuốn)`);

                            totalpriceUpdate = totalpriceUpdate + totalpriceUpdate * 0.1;
                        }
                    }
                }
                break;
            case 4:
                {
                    let luckyNumber;
                    let N;
                    let luckyCount=0;
                    let stringLucky="";
                    N = +prompt("Bạn muốn kiểm tra mã sách từ 1 đến bao nhiêu nhập (N):");
                    if(isNaN(N) || N <= 0){
                        alert("Vui lòng nhập số N dương !")
                        break;
                    }

                    console.log(`Danh sách mã may mắn bội của 3 nhưng không chia hết cho 5`);
                    for (let i = 1 ; i <= N ; i++){
                        if(i % 3 === 0 && i % 5 !== 0){
                            luckyCount++;
                            stringLucky += i +" ";
                        }
                        
                    }
                    console.log(stringLucky || "không có mã may mắn nào");
                    console.log(`=> tổng cộng có ${luckyCount} mã may mắn`);
                        break;
                }

            case 5:
                alert("Hệ thống đang đăng xuất...");
                break;

            default:
                alert("Lựa chọn không hợp lệ , vui lòng thử lại!!");
                break;
        }
    }
}
