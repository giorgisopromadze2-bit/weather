const DetailsCard = ({ weatherData }) => {

    if(!weatherData) return <p>Loading...</p>;

    const current = weatherData.current;
    const details = [
        { label: "Feels Like", value: `${current.feelslike_c}°`, icon:"/thermometer.png"},
        { label: "Humidity", value: `${current.humidity}%`, icon:"/water-drop.png"},
        { label: "Wind", value: `${current.wind_kph} km/h`, icon:"/windy.png"},
        { label: "Pressure", value: `${current.pressure_mb} hPa`, icon:"/barometer.png"},
        { label: "Visibility", value: `${current.vis_km} km`, icon:"/visibility.png"},
        { label: "UV Index", value: current.uv , icon:"/sunny.png"}
    ];

    return ( 
        <div className="details-card">
            <h3 className="details-title">WEATHER DETAILS</h3>
            <div className="details-grid">
                {details.map((item, index) => (
                    <div className="detail-item" key={index}>
                        <img src={item.icon} alt={item.label} className="detail-icon" />
                        <div className="detail-info">
                            <p className="label">{item.label}</p>
                            <h4 className="value">{item.value}</h4>
                        </div>
                    </div>
                ))}
            </div>
        </div>
     );
}
 
export default DetailsCard