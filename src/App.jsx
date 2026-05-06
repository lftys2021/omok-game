import { useState, useEffect, useRef } from 'react';
import Header from './Header';
import Menu from './Menu';
import MainGame from './MainGame';
import { isDoubleThree, checkWinner, getBestMove } from './logic';
import './App.css';

function App() {
  const SIZE = 19;
  const initialBoard = Array(SIZE).fill(null).map(() => Array(SIZE).fill(null));

  // --- 새로운 상태값 ---
  const [initialTime, setInitialTime] = useState(1); // 기본 1분
  const [timeLeft, setTimeLeft] = useState(60); // 남은 시간(초)
  const timerRef = useRef(null); // 인터벌 추적용

  // --- 새로운 상태값들 ---
  const [gameStarted, setGameStarted] = useState(false);
  const [gameMode, setGameMode] = useState('PVP'); // 'PVP' 또는 'PVA'
  const [playerColor, setPlayerColor] = useState(0); // 0: 흑, 1: 백 (PVA 모드용)
  // ---------------------

  const [isSidebarOpen, setIsSidebarOpen] = useState(true); // 기본적으로 열려있음

  // Menu.jsx 일부
  const [difficulty, setDifficulty] = useState('NORMAL');
  
  const [history, setHistory] = useState([initialBoard]);
  const [stepNumber, setStepNumber] = useState(0);
  const [winner, setWinner] = useState(null);

  // 현재 차례 계산 (0, 2, 4회차는 흑돌 / 1, 3, 5회차는 백돌)
  const isBlackNext = stepNumber % 2 === 0;
  // 현재 화면에 보여줄 판
  const currentBoard = history[stepNumber];
  
  // 타이머 실행 및 리셋 로직
  // --- 로직 1: 타이머 관리 (PVP, PVA 공통) ---
  useEffect(() => {
    // 게임 중이 아니거나 승자가 있으면 타이머 중지
    if (!gameStarted || winner) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    // 1. 차례가 바뀔 때마다 시간 리셋
    setTimeLeft(initialTime * 60);

    // 2. 이전 인터벌 청소 후 새로 시작
    if (timerRef.current) clearInterval(timerRef.current);

    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          handleTimeout(); // 시간 초과 함수 호출
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    // 3. 언마운트 시 클린업
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [stepNumber, gameStarted, winner, initialTime]);


  // --- 로직 2: AI 자동 착수 (PVA 전용) ---
  useEffect(() => {
    // AI 차례 조건 판별
    const isAiTurn = gameStarted && gameMode === 'PVA' && !winner && (stepNumber % 2 !== playerColor);

    if (isAiTurn) {
      console.log("AI 생각 중...");
      const aiTimer = setTimeout(() => {
        makeAiMove();
      }, 600); // AI가 너무 빨리 두면 어색하므로 약간의 딜레이

      return () => clearTimeout(aiTimer);
    }
  }, [stepNumber, gameStarted, gameMode, winner, playerColor]);

  // 시간 초과 시 패배 처리
  const handleTimeout = () => {
    const loser = stepNumber % 2 === 0 ? '흑돌' : '백돌';
    const finalWinner = loser === '흑돌' ? '백돌' : '흑돌';
    setWinner(`${finalWinner} (시간 초과 승)`);
  };

  const makeAiMove = () => {
    const aiColor = playerColor === 0 ? 1 : 0;
    // logic.jsx에서 가져온 정교한 알고리즘 사용
    const move = getBestMove(currentBoard, aiColor, difficulty);
    
    if (move) {
      handleClick(move.r, move.c);
    }
  };

  const handleClick = (row, col) => {
    // 1. 이미 돌이 있거나 승자가 있거나, 과거를 보고 있다면 리턴
    if (currentBoard[row][col] || winner) return;
    
    // 2. 과거 시점에서 새로운 돌을 두면 그 이후 히스토리는 삭제 (분기 처리)
    const historyPoint = history.slice(0, stepNumber + 1);
    const current = historyPoint[historyPoint.length - 1];
    
    // 3. 판 복사 및 돌 놓기
    const newBoard = current.map(rowArr => [...rowArr]);
    const currentColor = isBlackNext ? 0 : 1;

    // 흑돌일 경우 3-3 금수 체크
    if (currentColor === 0 && isDoubleThree(currentBoard, row, col, currentColor)) {
      alert("3-3 금수 위치입니다! 다른 곳에 두세요.");
      return;
    }

    newBoard[row][col] = currentColor;

    // 4. 상태 업데이트
    const nextHistory = [...historyPoint, newBoard];
    setHistory(nextHistory);
    setStepNumber(nextHistory.length - 1);
    
    // 5. 승리 판별 (새로 만든 판으로 직접 검사)
    if (checkWinner(newBoard, row, col, currentColor)) {
      setWinner(isBlackNext ? '흑돌' : '백돌');
    }
  };

  const handleReset = () => {
    setGameStarted(false); // 메뉴로 돌아가기
    setHistory([initialBoard]);
    setStepNumber(0);
    setWinner(null);
  };

  // --- 실제 게임 화면 렌더링 ---
  return (
    <div className="game-container">
      {!gameStarted ? (
        <Menu 
          gameMode={gameMode} setGameMode={setGameMode}
          playerColor={playerColor} setPlayerColor={setPlayerColor}
          initialTime={initialTime} setInitialTime={setInitialTime} // 시간 설정 전달
          // 3. Menu에서 난이도를 바꿀 수 있게 props 전달
          difficulty={difficulty} setDifficulty={setDifficulty}
          onStart={() => setGameStarted(true)}
        />
      ) : (
        <>
          <Header winner={winner} isBlackNext={stepNumber % 2 === 0} timeLeft={timeLeft} onReset={handleReset} />
          <MainGame 
            SIZE={SIZE}
            currentBoard={currentBoard}
            onSquareClick={handleClick}
            history={history}
            stepNumber={stepNumber}
            jumpTo={(s) => setStepNumber(s)}
            isSidebarOpen={isSidebarOpen}
            setIsSidebarOpen={setIsSidebarOpen}
          />
        </>
      )}
    </div>
  );
}

export default App;