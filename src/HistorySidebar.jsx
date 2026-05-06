// HistorySidebar.jsx
import React from 'react';

function HistorySidebar({ history, jumpTo, isOpen, onClose }) {
  return (
    <aside className={`history-sidebar ${!isOpen ? 'hidden' : ''}`}>
      <div className="sidebar-header">
        <h3>기록</h3>
        {/* 부모로부터 받은 onClose 함수를 버튼에 연결 */}
        <button className="close-icon-btn" onClick={onClose}>×</button>
      </div>
      <div className="history-list">
        {history.map((step, move) => (
          <button key={move} className="history-item" onClick={() => jumpTo(move)}>
            {move === 0 ? '시작' : `${move}수 : ${move % 2 === 1 ? '흑' : '백'}`}
          </button>
        ))}
      </div>
    </aside>
  );
}

export default HistorySidebar;