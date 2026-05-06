// logic.jsx

/**
 * 오목 승리 판별 함수
 * @param {Array} board - 15x15 2차원 배열
 * @param {number} row - 최근에 놓은 돌의 행 인덱스
 * @param {number} col - 최근에 놓은 돌의 열 인덱스
 * @param {number} color - 돌의 색상 (0: 흑, 1: 백)
 * @returns {boolean} - 승리 여부
 */
export function checkWinner(board, row, col, color) {
  const SIZE = 15;
  const directions = [
    [[0, 1], [0, -1]], // 가로 (동-서)
    [[1, 0], [-1, 0]], // 세로 (남-북)
    [[1, 1], [-1, -1]], // 대각선 (남동-북서)
    [[1, -1], [-1, 1]], // 대각선 (남서-북동)
  ];

  for (let dir of directions) {
    let count = 1;
    
    // 한 축의 양방향을 모두 검사
    for (let [dr, dc] of dir) {
      let r = row + dr;
      let c = col + dc;
      
      // 판 범위를 벗어나지 않고 같은 색의 돌이 연속되는 동안 카운트 증가
      while (
        r >= 0 && r < SIZE && 
        c >= 0 && c < SIZE && 
        board[r][c] === color
      ) {
        count++;
        r += dr;
        c += dc;
      }
    }
    
    // 5개 이상 연속되면 승리 (오목 규칙에 따라 정확히 5개인 '6목 금지'를 추가할 수도 있음)
    if (count >= 5) return true;
  }
  
  return false;
}

/**
 * 3-3 금수 체크 (흑돌 전용)
 */
export function isDoubleThree(board, row, col, color) {
  if (color !== 0) return false; // 백돌은 금수 제한 없음 (일반 규칙)

  const directions = [
    [0, 1],  // 가로
    [1, 0],  // 세로
    [1, 1],  // 대각선 \
    [1, -1], // 대각선 /
  ];

  let openThreeCount = 0;

  for (let [dr, dc] of directions) {
    if (isOpenThree(board, row, col, dr, dc, color)) {
      openThreeCount++;
    }
  }

  return openThreeCount >= 2;
}

/**
 * 특정 방향으로 '열린 3'인지 판별
 */
function isOpenThree(board, row, col, dr, dc, color) {
  // 임시로 돌을 놓아보고 시뮬레이션
  const SIZE = 19;
  const tempBoard = board.map(r => [...r]);
  tempBoard[row][col] = color;

  // 해당 방향으로 총 몇 개의 돌이 연결되어 있는지 확인
  let count = 1;
  let range = []; // 돌의 위치들 저장

  // 양방향 탐색
  [[dr, dc], [-dr, -dc]].forEach(([curDr, curDc]) => {
    let r = row + curDr;
    let c = col + curDc;
    while (r >= 0 && r < SIZE && c >= 0 && c < SIZE && tempBoard[r][c] === color) {
      count++;
      r += curDr;
      c += curDc;
    }
  });

  // 돌이 정확히 3개인 경우만 '3'으로 간주 (4-3 등은 별도 처리)
  if (count !== 3) return false;

  // 양 끝이 비어있는지(열린 3) 확인하는 로직 (단순화 버전)
  // 실제 오목 엔진은 여기서 한 칸 건너뛴 3 등 훨씬 복잡한 케이스를 계산해야 함
  let openEnds = 0;
  [[dr, dc], [-dr, -dc]].forEach(([curDr, curDc]) => {
    let r = row;
    let c = col;
    // 돌의 끝까지 이동
    while (r + curDr >= 0 && r + curDr < SIZE && c + curDc >= 0 && c + curDc < SIZE && tempBoard[r + curDr][c + curDc] === color) {
      r += curDr;
      c += curDc;
    }
    // 그 다음 칸이 비어있는지 확인
    const nextR = r + curDr;
    const nextC = c + curDc;
    if (nextR >= 0 && nextR < SIZE && nextC >= 0 && nextC < SIZE && tempBoard[nextR][nextC] === null) {
      openEnds++;
    }
  });

  return openEnds === 2; // 양쪽이 모두 열려있어야 '열린 3'
}

// AI가 인식할 패턴별 점수 테이블
const SCORE = {
  FIVE: 100000,      // 5개 완성 (승리)
  OPEN_FOUR: 10000,  // 열린 4 (양쪽 비어있음 - 사실상 승리)
  BLOCKED_FOUR: 1000,// 막힌 4 (한쪽만 비어있음)
  OPEN_THREE: 500,   // 열린 3
  BLOCKED_THREE: 100,// 막힌 3
  OPEN_TWO: 50,      // 열린 2
  DEFENSE_WEIGHT: 1.2 // 상대방 공격을 막을 때 가중치 (수비 중시)
};

/**
 * 특정 위치에 돌을 두었을 때의 가치 점수 계산
 */
function getPointScore(board, row, col, color) {
  let totalScore = 0;
  const directions = [[0, 1], [1, 0], [1, 1], [1, -1]];
  const opponent = color === 0 ? 1 : 0;

  directions.forEach(([dr, dc]) => {
    // 내 돌이 놓였을 때의 공격 점수
    totalScore += calculatePattern(board, row, col, dr, dc, color);
    // 상대방 돌이 놓였을 때의 수비 점수 (상대 점수를 내가 가로챔)
    totalScore += calculatePattern(board, row, col, dr, dc, opponent) * SCORE.DEFENSE_WEIGHT;
  });

  return totalScore;
}

function calculatePattern(board, row, col, dr, dc, color) {
  let count = 1;
  let openEnds = 0;
  const SIZE = 15;

  // 양방향 탐색
  [[dr, dc], [-dr, -dc]].forEach(([curDr, curDc]) => {
    let r = row + curDr;
    let c = col + curDc;
    while (r >= 0 && r < SIZE && c >= 0 && c < SIZE && board[r][c] === color) {
      count++;
      r += curDr;
      c += curDc;
    }
    // 끝이 비어있는지 확인
    if (r >= 0 && r < SIZE && c >= 0 && c < SIZE && board[r][c] === null) {
      openEnds++;
    }
  });

  if (count >= 5) return SCORE.FIVE;
  if (count === 4) return openEnds === 2 ? SCORE.OPEN_FOUR : SCORE.BLOCKED_FOUR;
  if (count === 3) return openEnds === 2 ? SCORE.OPEN_THREE : SCORE.BLOCKED_THREE;
  if (count === 2) return openEnds === 2 ? SCORE.OPEN_TWO : 0;
  return 0;
}

/**
 * 최종 AI 착수 결정 함수 (난이도 반영)
 */
export function getBestMove(board, color, difficulty) {
  const SIZE = 19;
  let moves = [];

  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE; c++) {
      if (board[r][c] === null) {
        const score = getPointScore(board, r, c, color);
        moves.push({ r, c, score });
      }
    }
  }

  // 점수 높은 순으로 정렬
  moves.sort((a, b) => b.score - a.score);

  // 난이도별 선택 로직
  if (difficulty === 'EASY') {
    // 하: 상위 50% 중 랜덤 (실수를 자주 함)
    const topMoves = moves.slice(0, Math.floor(moves.length * 0.5));
    return topMoves[Math.floor(Math.random() * topMoves.length)];
  } else if (difficulty === 'NORMAL') {
    // 중: 상위 3개 중 랜덤 (어느 정도 생각함)
    const topMoves = moves.slice(0, 3);
    return topMoves[Math.floor(Math.random() * topMoves.length)];
  } else {
    // 상: 무조건 최고 점수 (최선의 수)
    return moves[0];
  }
}