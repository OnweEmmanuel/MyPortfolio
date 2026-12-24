import Reveal from "./Reveal.jsx";

export default function BlockHead({ title, cmd }) {
  return (
    <Reveal className="block-head">
      <h2>{title}</h2>
      <span className="cmd">{cmd}</span>
    </Reveal>
  );
}
