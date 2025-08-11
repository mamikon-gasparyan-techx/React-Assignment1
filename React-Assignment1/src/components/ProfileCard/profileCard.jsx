import "./profileCard.css";

export default function ProfileCard({ name, title, imageUrl }) {
  return (
    <div className="card">
      <img src={imageUrl} alt={name} width="180px" height="200px"/>
      <div className="card-info">
        <p className="name">{name}</p>
        <p className="title">{title}</p>
      </div>
    </div>
  );
}
