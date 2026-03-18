// 1. Cú pháp khai báo mảng (từ khóa = [phan_tu_1, phan_tu_2,...])
// các kiểu dữ liệu trong JS: string, number, object, boolean, undefined, null, NaN
const numbers = [1, 2, 3, 4, 5, 6];
const students = ["Nguyễn Văn A", "Nguyễn Văn B"]; // "", '', ``
const products = [
  {
    id: 1,
    name: "Cam",
    price: 10000,
  },
  {
    id: 2,
    name: "Xoài",
    price: 20000,
  },
  {
    id: 3,
    name: "Dưa hấu",
    price: 50000,
  },
];

// 2. Truy cập phần tử của mảng
// Chỉ số trong mảng: bắt đầu từ vị trí 0
// Độ dài của mảng: sử dụng phương length. Ví dụ: const numbersLength = numbers.length
// Lấy ra phần tử của mảng: ten_mang[vi_tri_can_lay]

// Lấy ra độ dài của mảng numbers
const numbersLength = numbers.length;

console.log("Độ dài của mảng numbers: ", numbersLength);

// Lấy ra phần tử của mảng
console.log("Phần tử ở vị trí 4: ", numbers[4]);

// 3. Thao tác duyệt mảng (Khi mảng có độ dài lớn)
// Các thông tin cần thiết: xác định độ dài của mảng, điều kiện dừng, vị trí bắt đầu, bước nhảy
// for(khoi_tao; dieu_kien_dung; buoc_nhay){}
for (let i = 0; i < numbers.length; i++) {
  // Tại sao i = 0 và numbers.length

  // Lấy ra từng phần tử của mảng dựa chỉ số (i)
  // i = 0, 1, 2, 3, 4, 5
  // Vị trí 0 giá trị là 1
  console.log(`Vị trí ${i} giá trị là ${numbers[i]}`);
}

for (let i = 0; i < products.length; i++) {
  console.log("Sản phẩm: ", products[i].name);
}

// 4. Các thác tác làm việc với mảng (Thêm, sửa, xóa)
// 4.1. Thao tác thêm phần tử vào mảng
// 4.1.1. Thao tác thêm phần tử vào đầu mảng (unshift())
numbers.unshift(10, 20);

console.log("numbers sau khi thêm vào đầu: ", numbers);

// 4.1.2. Thao tác thêm phần tử vào cuối mảng (push())
numbers.push(10, 20);
console.log("numbers sau khi thêm vào cuối: ", numbers);

// 4.1.3. Thao tác thêm phần tử vào một vị trí cụ thể (splice())
numbers.splice(1, 0, 100);
console.log("numbers sau khi thêm vào một vị trí cụ thể: ", numbers);

// 4.2. Thao tác sửa (Xác định vị trí cần sửa trong mảng và gán lại bằng 1 giá trị mới)
numbers[2] = 30;

console.log("numbers sau khi cập nhật: ", numbers);

// 4.3. Thao tác xóa phần tử khỏi mảng
// 4.3.1. Xóa phần tử ở đầu (shift())
numbers.shift();
console.log("numbers sau khi xóa đầu: ", numbers);

// 4.3.1. Xóa phần tử ở 1 vị trí cụ thể (splice())
numbers.splice(1, 1);
console.log("numbers sau khi xóa ở vị trí 1: ", numbers);

numbers.splice(numbers.length - 1, 1); // Xóa phần tử gần cuối mảng
console.log("numbers sau khi xóa ở vị trí gần cuối: ", numbers);

const renderProducts = () => {
  products.forEach((element) => {
    // console.log(element.name);
    console.log(element);
  });
};

const createProduct = () => {
  // Ngầm hiểu dữ liệu đã đạt yêu cầu
  const id = products.length + 1;
  const name = "Mảng cầu";
  const price = 100000;

  //   Gom các dữ liệu rạc thành 1 đối tượng
  const newProduct = {
    id,
    name,
    price,
  };

  //   Thêm phần tử vào đầu mảng
  products.unshift(newProduct);

  console.log("Thêm sản phẩm thành công");
};

// Hàm sửa sản phẩm theo id
const updateProduct = (id) => {
  // Tìm kiếm phần tử trong mảng theo id
  const productIndex = products.findIndex((element) => element.id === id);

  if (productIndex !== -1) {
    // Nếu tìm thấy thì tiến hành sửa với tên: chuối, giá: 200000
    products[productIndex].name = "Chuối";
    products[productIndex].price = 200000;

    console.log("Cập nhật sản phẩm thành công");
  } else {
    // Nếu không tim thấy sẽ thông báo không tìm thấy
    console.log("Không tìm thấy sản phẩm");
  }
};

// Hàm xóa phần tử theo vị trí chỉ định
const deleteProduct = (index) => {
  products.splice(index, 1);
  console.log("Xóa sản phẩm thành công");
};

renderProducts();

createProduct();

renderProducts();

updateProduct(1);

renderProducts();

deleteProduct(2);

renderProducts();

// Bài tập về nhà: dựa vào cấu trên, xây dựng các hàm : thêm, sửa, xóa người dùng
// mỗi người dùng sẽ gồm 3 thông tin: id, name, email
