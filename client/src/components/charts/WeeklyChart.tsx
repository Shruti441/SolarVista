import { useQuery } from '@tanstack/react-query';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { apiRequest } from '@/lib/queryClient';

export default function WeeklyChart() {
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

  // Generate weekly energy generation data
  const generateWeeklyData = () => {
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    const totalCapacity = plants?.reduce((sum: number, plant: any) => 
      sum + parseFloat(plant.capacity), 0) || 1050;
    
    return days.map((day, index) => {
      // Simulate different daily generation based on day of week and weather patterns
      const baseDailyGeneration = totalCapacity * 8; // 8 hours of effective sun
      let variationFactor = 0.8 + Math.random() * 0.4; // 0.8 to 1.2 variation
      
      // Weekend might have slightly different patterns (less cloud cover)
      if (index >= 5) {
        variationFactor *= 1.1;
      }
      
      const energy = Math.round(baseDailyGeneration * variationFactor);
      
      return {
        day,
        energy,
        target: Math.round(baseDailyGeneration * 0.9), // Target is 90% of theoretical max
      };
    });
  };

  const chartData = generateWeeklyData();

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      const percentage = ((data.energy / data.target) * 100).toFixed(1);
      
      return (
        <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
          <p className="text-sm font-medium text-gray-900">{label}</p>
          <p className="text-sm text-volttera-green">
            {`Generated: ${data.energy} kWh`}
          </p>
          <p className="text-sm text-gray-600">
            {`Target: ${data.target} kWh`}
          </p>
          <p className="text-sm text-volttera-blue">
            {`Performance: ${percentage}%`}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="chart-container">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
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
            dataKey="day" 
            tick={{ fontSize: 12, fill: '#666' }}
            axisLine={{ stroke: '#e0e0e0' }}
          />
          <YAxis 
            tick={{ fontSize: 12, fill: '#666' }}
            axisLine={{ stroke: '#e0e0e0' }}
            label={{ value: 'Energy (kWh)', angle: -90, position: 'insideLeft' }}
          />
          <Tooltip content={<CustomTooltip />} />
          <Bar 
            dataKey="energy" 
            fill="hsl(158, 80%, 44%)"
            radius={[4, 4, 0, 0]}
            fillOpacity={0.9}
          />
          <Bar 
            dataKey="target" 
            fill="hsl(220, 90%, 56%)"
            fillOpacity={0.3}
            radius={[4, 4, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
