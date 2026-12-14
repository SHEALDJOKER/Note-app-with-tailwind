
export default function TemperatureCard(props) {
  return (
    <div >
        <h2 >{props.city}</h2>
        <h1 >{props.temperature}°C</h1>
        <p >{props.condition}</p>
    </div>
  );
}
