export default function Weather() {
  const days = [['Mon', '☀️', 18], ['Tue', '⛅', 16], ['Wed', '🌧️', 13], ['Thu', '☁️', 14]];
  return (
    <div className="weather">
      <h3>Weather · London</h3>
      <div className="weather-now"><span>⛅</span> 17°C <small>Partly cloudy</small></div>
      <div className="weather-days">
        {days.map(([d, i, t]) => <div key={d}><b>{d}</b><span>{i}</span>{t}°</div>)}
      </div>
    </div>
  );
}
