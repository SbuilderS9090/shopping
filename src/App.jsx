import  { useState } from 'react';
import ProductItem from './components/ProductItem';

export default function ProductList() {
  const [danhsach] = useState([
    { id: 1, mathang: 'Bàn phím cơ', sotien: 1200000 },
    { id: 2, mathang: 'Chuột không dây', sotien: 650000 },
    { id: 3, mathang: 'Tai nghe Gaming', sotien: 950000 },
    { id: 4, mathang: 'Lót chuột cỡ lớn', sotien: 150000 },
  ]);

  const [selectedIds, setSelectedIds] = useState([]);

  // Hàm truyền xuống con qua prop onToggle
  const handleToggleItem = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id)
        ? prev.filter((itemId) => itemId !== id)
        : [...prev, id]
    );
  };

  // Tính tổng tiền các món được chọn
  const tongTien = danhsach.reduce((acc, item) => {
    return selectedIds.includes(item.id) ? acc + Number(item.sotien) : acc;
  }, 0);

  return (
    <div style={{ maxWidth: 420, margin: '20px auto', fontFamily: 'sans-serif' }}>
      <h3>Danh sách sản phẩm</h3>

      {danhsach.map((item) => (
        <ProductItem
          key={item.id}
          item={item}                                  // Prop 1: Thông tin sản phẩm
          isChecked={selectedIds.includes(item.id)}    // Prop 2: Trạng thái đã tick hay chưa
          onToggle={handleToggleItem}                  // Prop 3: Hàm báo về cha khi bấm
        />
      ))}

      <div
        style={{
          marginTop: '16px',
          padding: '14px',
          backgroundColor: '#f3f4f6',
          borderRadius: '8px',
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: '18px',
        }}
      >
        <span>Tổng cộng ({selectedIds.length} món):</span>
        <strong style={{ color: '#dc2626' }}>
          {tongTien.toLocaleString('vi-VN')} đ
        </strong>
      </div>
    </div>
  );
}