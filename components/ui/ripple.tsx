export function Ripple() {
  return (
    <div className="ripple-stage" aria-hidden>
      <span className="ripple-ring" />
      <span className="ripple-ring" style={{ animationDelay: "1.2s" }} />
      <span className="ripple-ring" style={{ animationDelay: "2.4s" }} />
    </div>
  );
}
