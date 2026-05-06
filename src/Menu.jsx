// Menu.jsx
import React, { useState } from 'react';

function Menu({ gameMode, setGameMode, playerColor, setPlayerColor, initialTime, setInitialTime, difficulty, setDifficulty, onStart }) {
  
  // 규칙창을 보여줄지 결정하는 상태
  const [showRules, setShowRules] = useState(false);

  return (
    <div className="game-container menu-bg">
      <h1>Omok Game</h1>
      <div className="menu-card">
        <h2>게임 설정</h2>
        
        <div className="menu-item">
          <p>모드 선택</p>
          <div className="btn-group">
            <button 
              className={gameMode === 'PVP' ? 'active' : ''} 
              onClick={() => setGameMode('PVP')}
            >
              2인 플레이
            </button>
            <button 
              className={gameMode === 'PVA' ? 'active' : ''} 
              onClick={() => setGameMode('PVA')}
            >
              컴퓨터 대결
            </button>
          </div>
          
          <p>제한 시간 (분)</p>
          <select 
              value={initialTime} 
              onChange={(e) => setInitialTime(Number(e.target.value))}
              className="time-select"
          >
              <option value={1}>1분</option>
              <option value={3}>3분</option>
              <option value={5}>5분</option>
              <option value={10}>10분</option>
          </select>
        </div>

        {gameMode === 'PVA' && (
          <div className="menu-item">
            <p>내 색상 선택</p>
            <div className="btn-group">
              <button 
                className={playerColor === 0 ? 'active' : ''} 
                onClick={() => setPlayerColor(0)}
              >
                흑돌 (선공)
              </button>
              <button 
                className={playerColor === 1 ? 'active' : ''} 
                onClick={() => setPlayerColor(1)}
              >
                백돌 (후공)
              </button>
            </div>

            <p>AI 난이도</p>
            <div className="btn-group">
              {['EASY', 'NORMAL', 'HARD'].map(lvl => (
                <button 
                  key={lvl}
                  className={difficulty === lvl ? 'active' : ''} 
                  onClick={() => setDifficulty(lvl)}
                >
                  {lvl === 'EASY' ? '하' : lvl === 'NORMAL' ? '중' : '상'}
                </button>
              ))}
            </div>
          </div>
        )}
        
        <div className="menu-buttons">
          <button className="start-btn" onClick={onStart}>게임 시작</button>
          {/* 규칙 보기 버튼 추가 */}
          <button className="rules-btn" onClick={() => setShowRules(true)}>게임 규칙</button>
        </div>
      </div>

      {/* 규칙 모달창 */}
      {showRules && (
        <div className="modal-overlay" onClick={() => setShowRules(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>오목 게임 규칙</h3>
            <ul className="rules-list">
              <li><strong>기본:</strong> 돌 5개를 가로, 세로, 혹은 대각선으로 먼저 나열하면 승리합니다.</li>
              <li><strong>3-3 금수:</strong> 흑돌은 동시에 두 개의 열린 3을 만들 수 없습니다.</li>
              <li><strong>시간 초과:</strong> 정해진 제한 시간 내에 착수하지 못하면 패배합니다.</li>
              <li><strong>PVA 모드:</strong> 선택한 난이도에 따라 컴퓨터와 대결합니다.</li>
            </ul>
            <button className="close-btn" onClick={() => setShowRules(false)}>닫기</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Menu;