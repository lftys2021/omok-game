import React from 'react';

function Header({ winner, isBlackNext, timeLeft, onReset }) {
    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
    };

    return (
        <header lassName="game-header">
            <div className="header-left">
                <h1 className="logo" onClick={onReset} style={{cursor:'pointer'}}>OMOK</h1>
            </div>
            
            <div className="header-center">
                {winner ? (
                <div className="status-message winner-text">🎉 {winner} 승리!</div>
                ) : (
                <div className="status-container">
                    <span className="next-label">Next:</span>
                    <span className={`player-turn ${isBlackNext ? 'black' : 'white'}`}>
                    {isBlackNext ? '흑돌' : '백돌'}
                    </span>
                </div>
                )}
            </div>

            <div className="header-right">
                <div className={`timer-box ${timeLeft <= 10 ? 'urgent' : ''}`}>
                <span className="timer-icon">⏳</span>
                {formatTime(timeLeft)}
                </div>
                <button className="header-reset-btn" onClick={onReset}>메뉴로</button>
            </div>
        </header>
    );
}

export default Header;