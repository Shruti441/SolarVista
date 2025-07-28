import { useQuery } from '@tanstack/react-query';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { apiRequest } from '@/lib/queryClient';

export default function PowerChart() {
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

  // Generate hourly data points for today's power generation
  const generateHourlyData = () => {
    const data = [];
    const now = new Date();
    const currentHour = now.getHours();
    
    for (let hour = 0; hour < 24; hour++) {
      let power = 0;
      
      // Solar generation curve (0 at night, peak around noon)
      if (hour >= 6 && hour <= 18) {
        const normalizedHour = (hour - 6) / 12; // 0 to 1 from 6am to 6pm
        const basePower = Math.sin(normalizedHour * Math.PI);
        
        // Calculate total capacity from all plants
        const totalCapacity = plants?.reduce((sum: number, plant: any) => 
          sum + parseFloat(plant.capacity), 0) || 1050;
        
        power = totalCapacity * basePower * (0.7 + Math.random() * 0.3);
        
        // If it's past the current hour, use actual/simulated data
        if (hour > currentHour) {
          power = 0; // Future hours show 0
        }
      }
      
      data.push({
        time: `${hour.toString().padStart(2, '0')}:00`,
        power: Math.round(power * 10) / 10
      });
    }
    
    return data;
  };

  const chartData = generateHourlyData();

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
          <p className="text-sm font-medium text-gray-900">{`Time: ${label}`}</p>
          <p className="text-sm text-volttera-blue">
            {`Power: ${payload[0].value} kW`}
          </p>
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
            label={{ value: 'Power (kW)', angle: -90, position: 'insideLeft' }}
          />
          <Tooltip content={<CustomTooltip />} />
          <Line 
            type="monotone" 
            dataKey="power" 
            stroke="hsl(220, 90%, 56%)" 
            strokeWidth={3}
            fill="hsl(220, 90%, 56%)"
            fillOpacity={0.1}
            dot={{ fill: 'hsl(220, 90%, 56%)', strokeWidth: 2, r: 4 }}
            activeDot={{ r: 6, fill: 'hsl(220, 90%, 56%)' }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
