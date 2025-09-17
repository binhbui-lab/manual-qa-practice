/*
Bài 1: Bóc tách Dữ liệu sản phẩm từ một chuỗi duy nhất

Kịch bản: 
Trên trang chi tiết sản phẩm, đôi khi thông tin quan trọng như SKU (Mã sản phẩm) và tình trạng kho được hiển thị trong cùng một dòng văn bản. Script của bạn cần phải đọc dòng này và bóc tách ra từng thông tin riêng biệt để xác thực.
Dữ liệu thô từ UI:

const productInfo_text = "SKU: APL-IP15-BLK | Tình trạng: Còn hàng (5 sản phẩm)";
Yêu cầu:
1. Từ chuỗi productInfo_text, trích xuất ra mã SKU (APL-IP15-BLK) và gán vào một biến.
2. Cũng từ chuỗi đó, trích xuất ra số lượng sản phẩm trong kho (5) và gán vào một biến kiểu number.
3. In cả hai kết quả ra màn hình.
*/
const productInfo_text = "SKU: APL-IP15-BLK | Tình trạng: Còn hàng (5 sản phẩm)"
let product_name = productInfo_text.slice(4, 17)
let quantities = productInfo_text.slice(42,-10)
quantities = parseInt(quantities, 10)
// console.log(typeof(quantities))
console.log(`Name: ${product_name}`)
console.log(`Quantities: ${quantities}` + ` sản phẩm`)

/*
Bài 2: Xác thực Kết quả Tìm kiếm 

Kịch bản: 
Script automation của bạn đang chạy trên một trang chi tiết sản phẩm. Để thực hiện các bước tiếp theo như gọi API hoặc tìm kiếm trong database, bạn cần tạo ra một Product ID duy nhất và sạch sẽ từ các thông tin lộn xộn lấy từ giao diện người dùng (UI).
Dữ liệu thô từ UI:

const productTitle_UI = "  Apple iPhone 15 Pro Max - 256GB (Blue Titanium)  ";
const brandName_API = "apple";
const skuCode = "SKU#8825-A5";
* Yêu cầu:
* Bạn phải "sơ chế" và kết hợp các dữ liệu trên để tạo ra một chuỗi productId cuối cùng theo đúng định dạng sau:
* apple-iphone-15-pro-max-256gb-blue-titanium_sku-8825a5
*/

const productTitle_UI = "  Apple iPhone 15 Pro Max - 256GB (Blue Titanium)  "
const brandName_API = "apple"
const skuCode = "SKU#8825-A5"


// 1. Làm sạch title
let cleanTitle = productTitle_UI.trim().toLowerCase(); // loại bỏ khoảng trắng và viết thường
cleanTitle = cleanTitle.replace(/[\(\)]/g, ''); // loại bỏ dấu ngoặc
cleanTitle = cleanTitle.replace(/\s+/g, '-'); // thay khoảng trắng bằng dấu gạch ngang

// 2. Làm sạch SKU
let cleanSKU = skuCode.replace(/[^a-zA-Z0-9]/g, ''); // loại bỏ ký tự đặc biệt
cleanSKU = cleanSKU.toLowerCase(); // viết thường

// 3. In ra productId
const productId = `${brandName_API}-${cleanTitle}_sku-${cleanSKU}`;

console.log(productId);

