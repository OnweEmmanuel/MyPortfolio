// The framed app window around a scene's working demo.
export default function DemoWindow({ title, children }) {
  return (
    <div className="demo-window">
      <div className="demo-bar">
        <div className="window-dots" aria-hidden="true">
          <i></i>
          <i></i>
          <i></i>
        </div>
        <span>{title}</span>
      </div>
      <div className="demo-body">{children}</div>
      <p className="demo-note">recreation, made-up data</p>
    </div>
  );
}
