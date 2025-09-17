/* 
Cấu hình Môi trường Test
Kịch bản: Trước khi chạy một kịch bản test, bạn cần định nghĩa các thông số cấu hình cơ bản.

Yêu cầu:

Khai báo một hằng số (const) tên targetURL để lưu địa chỉ trang web cần test, ví dụ: "https://anhtester.com/".

Khai báo một biến (let) tên defaultTimeout để lưu thời gian chờ tối đa, gán giá trị là 5000 (kiểu number).

Khai báo một biến (let) tên isHeadlessMode để xác định có chạy trình duyệt ở chế độ ẩn danh không, gán giá trị là true (kiểu boolean).

Dùng console.log và template literals (dấu ` `) để in ra một báo cáo cấu hình rõ ràng.
*/
console.log(`Bai_1.1`) + `\n`
const targetURL = "https://anhtester.com"
let defaultTimeout = 5000
let isHeadlessMode = true
console.log(` URL_address: `+ targetURL +`\n`,
            `Timeout: ` + defaultTimeout +`\n`,
            `Headless_mode: ` + isHeadlessMode)   



/* Bài 2: Dữ liệu cho Test Case Đăng nhập
Kịch bản: Bạn đang chuẩn bị dữ liệu cho một test case đăng nhập.

Yêu cầu:

Khai báo một hằng số testUsername với giá trị là "tomsmith".

Khai báo một hằng số testPassword với giá trị là "SuperSecretPassword!".

Dùng console.log để in ra một dòng log mô phỏng hành động của kịch bản, ví dụ: LOG: Bắt đầu đăng nhập với người dùng 'tomsmith'...
*/

console.log(`Bai_1.2`) + `\n`
const testUsername = `tomsmith`
const testPassword = `SuperSecretPassword!`
const passwordLength = 20
console.log(` Log: bắt đầu với tên đăng nhập bằng "tomsmith"`+ `\n`,
            `PassInfor: mật khẩu có độ dài là ` + passwordLength)

/*
Bài 3: Quản lý Trạng thái Test
Kịch bản: Trong một kịch bản test, bạn cần theo dõi kết quả và các thông báo lỗi có thể xảy ra.

Yêu cầu:

Khai báo một biến testResult nhưng không gán giá trị cho nó, để biểu thị rằng test case này chưa chạy.

Khai báo một biến errorMessage và gán cho nó giá trị null, để biểu thị rằng hiện tại chưa có lỗi nào xảy ra.

Dùng console.log để in ra giá trị và kiểu dữ liệu (typeof) của cả hai biến trên.

Tạo một biến isTestPassed và gán cho nó kết quả của phép so sánh: errorMessage có bằng null hay không.

In ra trạng thái cuối cùng của bài test.
*/

console.log(`Bai_1.3`) + `\n`
let testResult
let errorMessage = null
console.log(` Giá trị biến testResult: ` + typeof(testResult) + `\n`,
            `Giá trị biến errorMessage: ` + typeof(errorMessage))
let isTestPassed
isTestPassed = Boolean(errorMessage === null)
console.log(` Gía trị của isTestPassed là: ` + isTestPassed)

/*
Bài 4: Báo cáo Thống kê Kết quả Test
Kịch bản: Sau khi một bộ test suite chạy xong, kịch bản của bạn cần thu thập các số liệu và in ra một báo cáo thống kê tóm tắt.

Yêu cầu:

Khai báo một hằng số tongSoTestCase với giá trị là 50 (number).

Khai báo một biến soTestPass với giá trị là 45 (number).

Khai báo một biến soTestFail với giá trị là 3 (number).

Khai báo một hằng số thoiGianThucThi (tính bằng giây) với giá trị là 120.5 (number).

Tính toán các chỉ số sau:

soTestSkip: số test case bị bỏ qua (là phần còn lại).

tiLePass: tỉ lệ test case thành công (pass) dưới dạng phần trăm. Công thức: (số test pass / tổng số test) * 100.

thoiGianTrungBinh: thời gian trung bình để chạy một test case.

Dùng console.log để in ra một báo cáo chi tiết và chuyên nghiệp.
*/

console.log(`Bai_1.4`) + `\n`
const tongSoTestCase = 50
let soTestPass = 45
let soTestFail = 3
const thoiGianThucThi = 1205
let soTestSkip = tongSoTestCase - (soTestPass + soTestFail)
let tiLePass = (soTestPass / tongSoTestCase) * 100
let thoiGianTrungBinh = thoiGianThucThi / (soTestFail + soTestFail)
console.log(
    ` Total test cases: ` + tongSoTestCase + ` cases` + `\n`,
    `Total cases passed: ` + soTestPass + ` cases` + `\n`,
    `Total cases failed: ` + soTestFail + ` cases` + `\n`,
    `Total cases skip: ` + soTestSkip + ` cases` + `\n`,
    `Execcution time: ` + thoiGianThucThi + `\n`,
    `Successful rate: ` + tiLePass + `%` + `\n`,
    `Average time: ` + thoiGianTrungBinh
)