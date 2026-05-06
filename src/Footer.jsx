// Footer.jsx
import React from 'react';

function Footer() {
  return (
    <footer className="rules-section">
      <h3>오목 게임 규칙</h3>
      <ul>
        <li><strong>승리 조건:</strong> 가로, 세로, 대각선 중 한 방향으로 같은 색 돌을 5개 먼저 나열하면 승리합니다.</li>
        <li><strong>흑돌(선공) 제한:</strong> 흑돌은 3-3, 4-4, 6목(장목)이 금지됩니다. (현재 3-3 체크 적용 중)</li>
        <li><strong>백돌(후공) 제한:</strong> 백돌은 금수 제한이 없으며, 6개 이상을 나열해도 승리로 인정됩니다.</li>
        <li><strong>무르기:</strong> 히스토리 목록이나 무르기 버튼을 눌러 언제든 이전 상태로 돌아갈 수 있습니다.</li>
      </ul>
    </footer>
  );
}

export default Footer;