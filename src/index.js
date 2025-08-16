import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./App.css";

function App() {
  return (
    <div className="card">
      <Avatar
        Image="https://images.unsplash.com/photo-1654444793780-0ccf56a86b80?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        Description="boy image"
      />
      <div className="data">
        <Intro
          name="Jonas schmadtmann"
          About="Full stack developer and teacher at udemy. When not coding or practing i
        like to play games eat and cook"
        />
        <SkillList />
      </div>
    </div>
  );
}

function Avatar(props) {
  return (
    <div>
      <img className="avatar" src={props.Image} alt={props.Description} />
    </div>
  );
}

function Intro(props) {
  return (
    <div>
      <h1>{props.name}</h1>
      <p>{props.About}</p>
    </div>
  );
}

function SkillList() {
  return (
    <div className="skill-list">
      <Skill skill="React" emoji="😁" color="red" />
      <Skill skill="HTML+CSS" emoji="👌" color="orange" />
      <Skill skill="JAVASCRIPT" emoji="🙌" color="yellow" />
      <Skill skill="NODE.JS" emoji="💕" color="green" />
    </div>
  );
}

function Skill(props) {
  return (
    <div className="skill" style={{ backgroundColor: props.color }}>
      <span>{props.skill}</span>
      <span>{props.emoji}</span>
    </div>
  );
}
const rootElement = document.getElementById("root");
const root = createRoot(rootElement);

root.render(
  <StrictMode>
    <App />
  </StrictMode>
);
