import { useQuery } from '@tanstack/react-query';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { apiRequest } from '@/lib/queryClient';

export default function IrradianceChart() {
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

  // Generate scatter plot data points correlating irradiance with power output
  const generateScatterData = () => {
    const data = [];
    const totalCapacity = plants?.reduce((sum: number, plant: any) => 
      sum + parseFloat(plant.capacity), 0) || 1050;
    
    // Generate 50 data points with realistic correlation
    for (let i = 0; i < 50; i++) {
      const irradiance = Math.random() * 800 + 200; // 200-1000 W/m²
      
      // Power should correlate with irradiance with some variance
      const efficiency = 0.15 + Math.random() * 0.1; // 15-25% efficiency
      const baselinePower = (irradiance / 1000) * totalCapacity * efficiency;
      const power = baselinePower * (0.8 + Math.random() * 0.4); // Add some variance
      
      data.push({
        irradiance: Math.round(irradiance),
        power: Math.round(power * 10) / 10
      });
    }
    
    return data.sort((a, b) => a.irradiance - b.irradiance);
  };

  const chartData = generateScatterData();

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
          <p className="text-sm font-medium text-gray-900">Power vs Irradiance</p>
          <p className="text-sm text-volttera-green">
            {`Irradiance: ${payload[0].payload.irradiance} W/m²`}
          </p>
          <p className="text-sm text-volttera-blue">
            {`Power: ${payload[0].payload.power} kW`}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="chart-container">
      <ResponsiveContainer width="100%" height="100%">
        <ScatterChart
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
            type="number"
            dataKey="irradiance" 
            tick={{ fontSize: 12, fill: '#666' }}
            axisLine={{ stroke: '#e0e0e0' }}
            label={{ value: 'Irradiance (W/m²)', position: 'bottom' }}
            domain={['dataMin - 50', 'dataMax + 50']}
          />
          <YAxis 
            type="number"
            dataKey="power"
            tick={{ fontSize: 12, fill: '#666' }}
            axisLine={{ stroke: '#e0e0e0' }}
            label={{ value: 'Power (kW)', angle: -90, position: 'insideLeft' }}
            domain={['dataMin - 20', 'dataMax + 20']}
          />
          <Tooltip content={<CustomTooltip />} />
          <Scatter 
            data={chartData} 
            fill="hsl(158, 80%, 44%)"
            fillOpacity={0.8}
          />
        </ScatterChart>
      </ResponsiveContainer>
    </div>
  );
}
