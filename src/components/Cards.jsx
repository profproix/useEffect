const Cards = ({ characters }) => {
  return (
    <div className="cards">
      {characters.map((c, index) => (
        <div key={index} className="card">
          {c.name}
        </div>
      ))}
    </div>
  );
};
export default Cards;
