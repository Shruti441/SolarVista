import { useQuery } from '@tanstack/react-query';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { apiRequest } from '@/lib/queryClient';

export default function WeatherChart() {
  const { data: plants } = useQuery({
    queryKey: ['/api/plants'],
    queryFn: async () => {
      const token = localStorage.getItem('volttera_token');
      const res = await apiRequest('GET', '/api/plants', undefined, {
        Authorization: `Bearer ${token}`
      });
      return res.json();
    },
  });

  // Generate 24-hour weather data
  const generateWeatherData = () => {
    const data = [];
    
    for (let hour = 0; hour < 24; hour++) {
      let irradiance = 0;
      let temperature = 20 + Math.random() * 10; // Base temperature 20-30°C
      
      // Solar irradiance curve (0 at night, peak around noon)
      if (hour >= 5 && hour <= 19) {
        const normalizedHour = (hour - 5) / 14; // 0 to 1 from 5am to 7pm
        irradiance = Math.sin(normalizedHour * Math.PI) * (800 + Math.random() * 200);
        
        // Temperature correlates with irradiance
        temperature += (irradiance / 1000) * 15;
      }
      
      // Night temperatures are cooler
      if (hour < 6 || hour > 20) {
        temperature *= 0.8;
      }
      
      data.push({
        time: `${hour.toString().padStart(2, '0')}:00`,
        irradiance: Math.round(irradiance),
        temperature: Math.round(temperature * 10) / 10,
        windSpeed: 5 + Math.random() * 15, // 5-20 km/h
        humidity: 40 + Math.random() * 40, // 40-80%
      });
    }
    
    return data;
  };

  const chartData = generateWeatherData();

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
          <p className="text-sm font-medium text-gray-900">{`Time: ${label}`}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {`${entry.name}: ${entry.value}${
                entry.dataKey === 'irradiance' ? ' W/m²' :
                entry.dataKey === 'temperature' ? '°C' :
                entry.dataKey === 'windSpeed' ? ' km/h' :
                entry.dataKey === 'humidity' ? '%' : ''
              }`}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="chart-container">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={chartData}
          margin={{
            top: 20,
            right: 30,
            left: 20,
            bottom: 20,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis 
            dataKey="time" 
            tick={{ fontSize: 12, fill: '#666' }}
            axisLine={{ stroke: '#e0e0e0' }}
          />
          <YAxis 
            tick={{ fontSize: 12, fill: '#666' }}
            axisLine={{ stroke: '#e0e0e0' }}
            label={{ value: 'Irradiance (W/m²)', angle: -90, position: 'insideLeft' }}
          />
          <Tooltip content={<CustomTooltip />} />
          <Line 
            type="monotone" 
            dataKey="irradiance" 
            stroke="hsl(41, 96%, 48%)" 
            strokeWidth={3}
            name="Solar Irradiance"
            dot={{ fill: 'hsl(41, 96%, 48%)', strokeWidth: 2, r: 3 }}
            activeDot={{ r: 5, fill: 'hsl(41, 96%, 48%)' }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
