export default function Header({ onClear, canClear }) {
  return (
    <header className="topbar">
      <div className="topbar-content">
        <div className="brand">Botify</div>
        <div className="spacer" />
        <button className="clear-btn" onClick={onClear} disabled={!canClear} aria-label="Clear chat">
          Clear
        </button>
      </div>
    </header>
  );
}


