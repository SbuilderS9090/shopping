
// Nhận dữ liệu và hàm từ cha qua props
export default function ProductItem({ item, isChecked, onToggle }) {
  return (
    <div
      onClick={() => onToggle(item.id)}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '12px',
        marginBottom: '8px',
        border: isChecked ? '2px solid #2563eb' : '1px solid #ddd',
        borderRadius: '8px',
        backgroundColor: isChecked ? '#eff6ff' : '#fff',
        cursor: 'pointer',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <input
          type="checkbox"
          checked={isChecked}
          onChange={() => {}}
          style={{ width: 18, height: 18, cursor: 'pointer' }}
        />
        <span>{item.mathang}</span>
      </div>

      <strong>{Number(item.sotien).toLocaleString('vi-VN')} đ</strong>
    </div>
  );
}