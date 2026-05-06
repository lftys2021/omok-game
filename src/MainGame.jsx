// MainGame.jsx
import React from 'react';
import Square from './Square';
import HistorySidebar from './HistorySidebar';

function MainGame({ SIZE, currentBoard, onSquareClick, history, stepNumber, jumpTo, isSidebarOpen, setIsSidebarOpen}) {
  return (
    <main className={`main-layout ${isSidebarOpen ? 'sidebar-open' : 'sidebar-closed'}`}>
      {/* 1. 게임판 영역 */}
      <div className="game-section">
        {/* 배경 선 레이어: 중앙에 위치하며 전체의 18/19 크기 */}
        <div className="board-wrapper">
            <div className="board-background">
            {[...Array(SIZE - 1)].map((_, r) => (
                <div key={r} className="grid-row">
                {[...Array(SIZE - 1)].map((_, c) => (
                    <div key={c} className="grid-cell" />
                ))}
                </div>
            ))}
            </div>

            {/* 실제 클릭 레이어: 전체 100% 크기 */}
            <div className="intersection-layer">
            {currentBoard.map((rowArr, r) => (
                <div key={r} className="int-row">
                {rowArr.map((cell, c) => (
                    <Square key={c} value={cell} onClick={() => onSquareClick(r, c)} />
                ))}
                </div>
            ))}
            </div>
        </div>

        {/* 사이드바가 닫혀있을 때 나타나는 열기 버튼 */}
        {!isSidebarOpen && (
          <button className="sidebar-toggle-btn open" onClick={() => setIsSidebarOpen(true)}>
            📜 History
          </button>
        )}
      </div>

      <HistorySidebar 
        history={history} 
        jumpTo={jumpTo} 
        isOpen={isSidebarOpen} 
        onClose={() => setIsSidebarOpen(false)} 
      />
    </main>
  );
}

export default MainGame;