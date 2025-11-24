import "./FloatingParticles.css";

function FloatingParticles() {
  //Create array of 20 particles with css-based positioning
  const particleCount = 20;

  return (
    <div className="particles-container">
      {Array.from({ length: particleCount }).map((_, i) => (
        <div key={i} className={`particle particle-${i + 1}`} />
      ))}
    </div>
  );
}

export default FloatingParticles;
