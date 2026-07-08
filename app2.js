const fs = require('fs').promises;

// Viết hàm Async/Await
const processData = async () => {
try {
    console.log("Đang đọc dữ liệu từ tập tin...");

    const rawData = await fs.readFile('./data.json', 'utf-8');

    const products = JSON.parse(rawData);
    console.log("Đọc thành công! Tổng số sản phẩm:", products.length);

    const gears = products.filter(item => item.category === 'Gear');
    console.log("Các sản phẩm Gear:", gears);
    // Yêu cầu 2 (Map): Tạo ra một mảng chỉ chứa tên các sản phẩm
  
    const productNames = products.map(item => item.name);
    console.log("Danh sách tên sản phẩm:", productNames);
    
    // Yêu cầu 3 (Reduce): Tính tổng tiền nếu mua tất cả sản phẩm trong danh sách
    const totalPrice = products.reduce((total, item) => total + item.price, 0);
    console.log(`Tổng giá trị kho hàng: ${totalPrice} VNĐ`);
} catch (error) {
// Bắt lỗi nếu file không tồn tại hoặc sai đường dẫn
    console.log("Lỗi khi đọc dữ liệu:", error.message);
}
};
// Kích hoạt hàm
processData();