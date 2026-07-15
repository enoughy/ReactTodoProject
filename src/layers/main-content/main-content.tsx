import "./main-content.css";

export function MainContent({ children }: any) {
  return (
    <div className="main-content">
      <div className="main-header">
        <h2>Tasks</h2>
      </div>
      <div className="children-elements">{children}</div>
    </div>
  );
}
