function Square({ value, onClick }) {
    return (
      <div className="square" onClick={onClick}>
        {/* value가 0이면 흑돌, 1이면 백돌 */}
        {value !== null && (
          <div className={`stone ${value === 0 ? 'black' : 'white'}`} />
        )}
      </div>
    );
  }
  
  export default Square;