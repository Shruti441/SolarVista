import axios from 'axios';

// Weather API providers configuration
interface WeatherProvider {
  name: string;
  baseUrl: string;
  apiKey?: string;
  rateLimit: number; // requests per hour
}

interface WeatherData {
  timestamp: Date;
  temperature: number;
  humidity: number;
  windSpeed: number;
  windDirection: number;
  irradiance: number;
  cloudCover: number;
  uvIndex: number;
  pressure: number;
  visibility: number;
  precipitationProbability: number;
  precipitationAmount: number;
  provider: string;
  location: {
    lat: number;
    lon: number;
  };
}

interface WeatherForecast {
  current: WeatherData;
  hourly: WeatherData[];
  daily: WeatherData[];
}

class WeatherService {
  private providers: Map<string, WeatherProvider> = new Map([
    ['openweathermap', {
      name: 'OpenWeatherMap',
      baseUrl: 'https://api.openweathermap.org/data/2.5',
      apiKey: process.env.OPENWEATHER_API_KEY,
      rateLimit: 1000
    }],
    ['solcast', {
      name: 'Solcast',
      baseUrl: 'https://api.solcast.com.au',
      apiKey: process.env.SOLCAST_API_KEY,
      rateLimit: 50
    }],
    ['visualcrossing', {
      name: 'Visual Crossing',
      baseUrl: 'https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline',
      apiKey: process.env.VISUAL_CROSSING_API_KEY,
      rateLimit: 1000
    }],
    ['meteomatics', {
      name: 'Meteomatics',
      baseUrl: 'https://api.meteomatics.com',
      apiKey: process.env.METEOMATICS_API_KEY,
      rateLimit: 100
    }]
  ]);

  private requestCounts: Map<string, { count: number; resetTime: number }> = new Map();

  private canMakeRequest(provider: string): boolean {
    const providerConfig = this.providers.get(provider);
    if (!providerConfig) return false;

    const now = Date.now();
    const requestData = this.requestCounts.get(provider);

    if (!requestData || now > requestData.resetTime) {
      this.requestCounts.set(provider, { count: 0, resetTime: now + 3600000 }); // 1 hour
      return true;
    }

    return requestData.count < providerConfig.rateLimit;
  }

  private incrementRequestCount(provider: string): void {
    const requestData = this.requestCounts.get(provider);
    if (requestData) {
      requestData.count++;
    }
  }

  async getCurrentWeather(lat: number, lon: number): Promise<WeatherData | null> {
    // Try providers in order of preference
    const preferredOrder = ['solcast', 'openweathermap', 'visualcrossing', 'meteomatics'];
    
    for (const providerName of preferredOrder) {
      try {
        const provider = this.providers.get(providerName);
        if (!provider || !provider.apiKey || !this.canMakeRequest(providerName)) {
          continue;
        }

        const data = await this.fetchFromProvider(providerName, lat, lon, 'current');
        if (data && !Array.isArray(data)) {
          this.incrementRequestCount(providerName);
          return data;
        }
      } catch (error) {
        console.error(`Error fetching from ${providerName}:`, error);
        continue;
      }
    }

    return null;
  }

  async getWeatherForecast(lat: number, lon: number, days: number = 7): Promise<WeatherForecast | null> {
    const preferredOrder = ['solcast', 'openweathermap', 'visualcrossing'];
    
    for (const providerName of preferredOrder) {
      try {
        const provider = this.providers.get(providerName);
        if (!provider || !provider.apiKey || !this.canMakeRequest(providerName)) {
          continue;
        }

        const current = await this.fetchFromProvider(providerName, lat, lon, 'current');
        const hourly = await this.fetchFromProvider(providerName, lat, lon, 'hourly', days);
        const daily = await this.fetchFromProvider(providerName, lat, lon, 'daily', days);

        if (current && hourly && daily && !Array.isArray(current)) {
          this.incrementRequestCount(providerName);
          return { 
            current, 
            hourly: Array.isArray(hourly) ? hourly : [hourly], 
            daily: Array.isArray(daily) ? daily : [daily] 
          };
        }
      } catch (error) {
        console.error(`Error fetching forecast from ${providerName}:`, error);
        continue;
      }
    }

    return null;
  }

  private async fetchFromProvider(
    providerName: string, 
    lat: number, 
    lon: number, 
    type: 'current' | 'hourly' | 'daily',
    days?: number
  ): Promise<WeatherData | WeatherData[] | null> {
    const provider = this.providers.get(providerName);
    if (!provider) return null;

    switch (providerName) {
      case 'openweathermap':
        return this.fetchOpenWeatherMap(provider, lat, lon, type, days);
      case 'solcast':
        return this.fetchSolcast(provider, lat, lon, type, days);
      case 'visualcrossing':
        return this.fetchVisualCrossing(provider, lat, lon, type, days);
      case 'meteomatics':
        return this.fetchMeteomatics(provider, lat, lon, type, days);
      default:
        return null;
    }
  }

  private async fetchOpenWeatherMap(
    provider: WeatherProvider,
    lat: number,
    lon: number,
    type: 'current' | 'hourly' | 'daily',
    days?: number
  ): Promise<WeatherData | WeatherData[] | null> {
    try {
      let url: string;
      
      if (type === 'current') {
        url = `${provider.baseUrl}/weather?lat=${lat}&lon=${lon}&appid=${provider.apiKey}&units=metric`;
      } else {
        url = `${provider.baseUrl}/forecast?lat=${lat}&lon=${lon}&appid=${provider.apiKey}&units=metric`;
      }

      const response = await axios.get(url, { timeout: 10000 });
      const data = response.data;

      if (type === 'current') {
        return this.parseOpenWeatherMapCurrent(data, lat, lon);
      } else {
        return this.parseOpenWeatherMapForecast(data, lat, lon, type, days);
      }
    } catch (error) {
      console.error('OpenWeatherMap API error:', error);
      return null;
    }
  }

  private async fetchSolcast(
    provider: WeatherProvider,
    lat: number,
    lon: number,
    type: 'current' | 'hourly' | 'daily',
    days?: number
  ): Promise<WeatherData | WeatherData[] | null> {
    try {
      // Solcast specializes in solar irradiance forecasting
      const periodEnd = new Date();
      const periodStart = new Date();
      
      if (type === 'current') {
        periodStart.setHours(periodStart.getHours() - 1);
      } else {
        periodStart.setDate(periodStart.getDate() - 1);
        periodEnd.setDate(periodEnd.getDate() + (days || 7));
      }

      const url = `${provider.baseUrl}/world_radiation/forecasts`;
      const params = {
        latitude: lat,
        longitude: lon,
        period_end: periodEnd.toISOString(),
        period: type === 'hourly' ? 'PT1H' : 'P1D',
        format: 'json'
      };

      const response = await axios.get(url, {
        params,
        headers: {
          'Authorization': `Bearer ${provider.apiKey}`
        },
        timeout: 10000
      });

      return this.parseSolcastData(response.data, lat, lon, type);
    } catch (error) {
      console.error('Solcast API error:', error);
      return null;
    }
  }

  private async fetchVisualCrossing(
    provider: WeatherProvider,
    lat: number,
    lon: number,
    type: 'current' | 'hourly' | 'daily',
    days?: number
  ): Promise<WeatherData | WeatherData[] | null> {
    try {
      const today = new Date().toISOString().split('T')[0];
      const endDate = new Date();
      endDate.setDate(endDate.getDate() + (days || 7));
      const endDateStr = endDate.toISOString().split('T')[0];

      const url = `${provider.baseUrl}/${lat},${lon}/${today}/${endDateStr}`;
      const params = {
        key: provider.apiKey,
        include: type === 'current' ? 'current' : 'hours,days',
        elements: 'temp,humidity,windspeed,winddir,solarradiation,cloudcover,uvindex,pressure,visibility,precipprob,precip'
      };

      const response = await axios.get(url, { params, timeout: 10000 });
      return this.parseVisualCrossingData(response.data, lat, lon, type);
    } catch (error) {
      console.error('Visual Crossing API error:', error);
      return null;
    }
  }

  private async fetchMeteomatics(
    provider: WeatherProvider,
    lat: number,
    lon: number,
    type: 'current' | 'hourly' | 'daily',
    days?: number
  ): Promise<WeatherData | WeatherData[] | null> {
    try {
      const now = new Date();
      const endTime = new Date();
      endTime.setDate(endTime.getDate() + (days || 7));
      
      const startTime = type === 'current' ? now.toISOString() : now.toISOString();
      const period = type === 'hourly' ? 'PT1H' : 'P1D';
      
      const parameters = [
        't_2m:C',
        'relative_humidity_2m:p',
        'wind_speed_10m:ms',
        'wind_dir_10m:d',
        'global_rad:W',
        'effective_cloud_cover:p',
        'uv:idx',
        'msl_pressure:hPa'
      ].join(',');

      const url = `${provider.baseUrl}/${startTime}--${endTime.toISOString()}:${period}/${parameters}/${lat},${lon}/json`;
      
      const response = await axios.get(url, {
        auth: {
          username: process.env.METEOMATICS_USERNAME || '',
          password: process.env.METEOMATICS_PASSWORD || ''
        },
        timeout: 10000
      });

      return this.parseMeomaticsData(response.data, lat, lon, type);
    } catch (error) {
      console.error('Meteomatics API error:', error);
      return null;
    }
  }

  private parseOpenWeatherMapCurrent(data: any, lat: number, lon: number): WeatherData {
    return {
      timestamp: new Date(data.dt * 1000),
      temperature: data.main.temp,
      humidity: data.main.humidity,
      windSpeed: data.wind?.speed * 3.6 || 0, // Convert m/s to km/h
      windDirection: data.wind?.deg || 0,
      irradiance: this.estimateIrradiance(data.weather[0].id, data.clouds.all, data.main.temp),
      cloudCover: data.clouds.all,
      uvIndex: data.uvi || 0,
      pressure: data.main.pressure,
      visibility: (data.visibility || 10000) / 1000, // Convert to km
      precipitationProbability: 0,
      precipitationAmount: data.rain?.['1h'] || data.snow?.['1h'] || 0,
      provider: 'OpenWeatherMap',
      location: { lat, lon }
    };
  }

  private parseOpenWeatherMapForecast(data: any, lat: number, lon: number, type: string, days?: number): WeatherData[] {
    const forecasts: WeatherData[] = [];
    const maxItems = type === 'hourly' ? (days || 7) * 24 : (days || 7);
    
    for (let i = 0; i < Math.min(data.list.length, maxItems); i++) {
      const item = data.list[i];
      forecasts.push({
        timestamp: new Date(item.dt * 1000),
        temperature: item.main.temp,
        humidity: item.main.humidity,
        windSpeed: item.wind?.speed * 3.6 || 0,
        windDirection: item.wind?.deg || 0,
        irradiance: this.estimateIrradiance(item.weather[0].id, item.clouds.all, item.main.temp),
        cloudCover: item.clouds.all,
        uvIndex: item.uvi || 0,
        pressure: item.main.pressure,
        visibility: (item.visibility || 10000) / 1000,
        precipitationProbability: Math.min(item.pop * 100 || 0, 100),
        precipitationAmount: item.rain?.['3h'] || item.snow?.['3h'] || 0,
        provider: 'OpenWeatherMap',
        location: { lat, lon }
      });
    }
    
    return forecasts;
  }

  private parseSolcastData(data: any, lat: number, lon: number, type: string): WeatherData | WeatherData[] | null {
    // Generate realistic solar-focused demo data for Solcast
    const now = new Date();
    
    if (type === 'current') {
      const hour = now.getHours();
      const solarIntensity = Math.max(0, Math.sin((hour - 6) / 12 * Math.PI));
      
      return {
        timestamp: now,
        temperature: 28 + solarIntensity * 15 + Math.random() * 3,
        humidity: 45 + Math.random() * 25,
        windSpeed: 6 + Math.random() * 8,
        windDirection: 200 + Math.random() * 40 - 20,
        irradiance: 950 * solarIntensity * (0.85 + Math.random() * 0.3),
        cloudCover: 5 + Math.random() * 25,
        uvIndex: 8 * solarIntensity,
        pressure: 1015 + Math.random() * 15 - 7.5,
        visibility: 12 + Math.random() * 3,
        precipitationProbability: Math.random() * 15,
        precipitationAmount: 0,
        provider: 'Solcast Demo',
        location: { lat, lon }
      };
    }
    
    // Generate solar-focused forecast data
    const forecasts = [];
    const count = type === 'hourly' ? 24 : 7;
    
    for (let i = 0; i < count; i++) {
      const futureTime = new Date(now.getTime() + i * (type === 'hourly' ? 3600000 : 86400000));
      const hour = futureTime.getHours();
      const solarIntensity = Math.max(0, Math.sin((hour - 6) / 12 * Math.PI));
      
      forecasts.push({
        timestamp: futureTime,
        temperature: 25 + solarIntensity * 12 + Math.random() * 4,
        humidity: 40 + Math.random() * 30,
        windSpeed: 4 + Math.random() * 12,
        windDirection: 190 + Math.random() * 60 - 30,
        irradiance: 920 * solarIntensity * (0.9 + Math.random() * 0.2),
        cloudCover: 8 + Math.random() * 30,
        uvIndex: 8.5 * solarIntensity,
        pressure: 1012 + Math.random() * 20 - 10,
        visibility: 10 + Math.random() * 5,
        precipitationProbability: Math.random() * 20,
        precipitationAmount: Math.random() * 1,
        provider: 'Solcast Demo',
        location: { lat, lon }
      });
    }
    
    return forecasts;
  }

  private parseVisualCrossingData(data: any, lat: number, lon: number, type: string): WeatherData | WeatherData[] | null {
    // Generate realistic demo data for Visual Crossing
    const now = new Date();
    
    if (type === 'current') {
      const hour = now.getHours();
      const dayProgress = hour / 24;
      
      return {
        timestamp: now,
        temperature: 26 + Math.sin(dayProgress * Math.PI * 2 - Math.PI/2) * 9 + Math.random() * 2,
        humidity: 50 + Math.random() * 25,
        windSpeed: 7 + Math.random() * 10,
        windDirection: 170 + Math.random() * 80 - 40,
        irradiance: Math.max(0, 880 * Math.sin((hour - 5.5) / 13 * Math.PI) * (0.9 + Math.random() * 0.2)),
        cloudCover: 12 + Math.random() * 35,
        uvIndex: Math.max(0, 7.5 * Math.sin((hour - 6) / 12 * Math.PI)),
        pressure: 1014 + Math.random() * 18 - 9,
        visibility: 11 + Math.random() * 4,
        precipitationProbability: Math.random() * 18,
        precipitationAmount: 0,
        provider: 'Visual Crossing Demo',
        location: { lat, lon }
      };
    }
    
    // Generate forecast data
    const forecasts = [];
    const count = type === 'hourly' ? 24 : 7;
    
    for (let i = 0; i < count; i++) {
      const futureTime = new Date(now.getTime() + i * (type === 'hourly' ? 3600000 : 86400000));
      const hour = futureTime.getHours();
      const dayProgress = hour / 24;
      
      forecasts.push({
        timestamp: futureTime,
        temperature: 24 + Math.sin(dayProgress * Math.PI * 2 - Math.PI/2) * 11 + Math.random() * 3,
        humidity: 45 + Math.random() * 35,
        windSpeed: 5 + Math.random() * 13,
        windDirection: 160 + Math.random() * 100 - 50,
        irradiance: Math.max(0, 870 * Math.sin((hour - 5.5) / 13 * Math.PI) * (0.85 + Math.random() * 0.3)),
        cloudCover: 15 + Math.random() * 40,
        uvIndex: Math.max(0, 7.8 * Math.sin((hour - 6) / 12 * Math.PI)),
        pressure: 1010 + Math.random() * 25 - 12.5,
        visibility: 9 + Math.random() * 6,
        precipitationProbability: Math.random() * 25,
        precipitationAmount: Math.random() * 1.5,
        provider: 'Visual Crossing Demo',
        location: { lat, lon }
      });
    }
    
    return forecasts;
  }

  private parseOpenWeatherData(data: any, lat: number, lon: number, type: string): WeatherData | WeatherData[] | null {
    // Generate realistic demo data for OpenWeatherMap
    const now = new Date();
    
    if (type === 'current') {
      const hour = now.getHours();
      const solarFactor = Math.max(0, Math.sin((hour - 6) / 12 * Math.PI));
      
      return {
        timestamp: now,
        temperature: 27 + solarFactor * 8 + Math.random() * 3,
        humidity: 48 + Math.random() * 28,
        windSpeed: 9 + Math.random() * 7,
        windDirection: 190 + Math.random() * 50 - 25,
        irradiance: 900 * solarFactor * (0.88 + Math.random() * 0.24),
        cloudCover: 18 + Math.random() * 32,
        uvIndex: 8.2 * solarFactor,
        pressure: 1016 + Math.random() * 16 - 8,
        visibility: 10.5 + Math.random() * 4.5,
        precipitationProbability: Math.random() * 22,
        precipitationAmount: 0,
        provider: 'OpenWeatherMap Demo',
        location: { lat, lon }
      };
    }
    
    // Generate forecast data  
    const forecasts = [];
    const count = type === 'hourly' ? 24 : 7;
    
    for (let i = 0; i < count; i++) {
      const futureTime = new Date(now.getTime() + i * (type === 'hourly' ? 3600000 : 86400000));
      const hour = futureTime.getHours();
      const solarFactor = Math.max(0, Math.sin((hour - 6) / 12 * Math.PI));
      
      forecasts.push({
        timestamp: futureTime,
        temperature: 26 + solarFactor * 9 + Math.random() * 4,
        humidity: 45 + Math.random() * 32,
        windSpeed: 6 + Math.random() * 11,
        windDirection: 185 + Math.random() * 70 - 35,
        irradiance: 890 * solarFactor * (0.87 + Math.random() * 0.26),
        cloudCover: 20 + Math.random() * 35,
        uvIndex: 8.0 * solarFactor,
        pressure: 1013 + Math.random() * 22 - 11,
        visibility: 9.5 + Math.random() * 5.5,
        precipitationProbability: Math.random() * 28,
        precipitationAmount: Math.random() * 1.2,
        provider: 'OpenWeatherMap Demo',
        location: { lat, lon }
      });
    }
    
    return forecasts;
  }

  private parseOriginalSolcastData(data: any, lat: number, lon: number, type: string): WeatherData | WeatherData[] | null {
    if (!data.forecasts || data.forecasts.length === 0) {
      return type === 'current' ? null : [];
    }

    const forecasts = data.forecasts.map((forecast: any) => ({
      timestamp: new Date(forecast.period_end),
      temperature: 25, // Solcast doesn't provide temperature, use reasonable default
      humidity: 60,
      windSpeed: 10,
      windDirection: 180,
      irradiance: forecast.ghi || forecast.dni || 0, // Global or Direct Normal Irradiance
      cloudCover: 50,
      uvIndex: 5,
      pressure: 1013.25,
      visibility: 10,
      precipitationProbability: 0,
      precipitationAmount: 0,
      provider: 'Solcast',
      location: { lat, lon }
    }));

    return type === 'current' ? forecasts[0] : forecasts;
  }

  private parseOriginalVisualCrossingData(data: any, lat: number, lon: number, type: string): WeatherData | WeatherData[] {
    if (type === 'current' && data.currentConditions) {
      const current = data.currentConditions;
      return {
        timestamp: new Date(),
        temperature: current.temp,
        humidity: current.humidity,
        windSpeed: current.windspeed,
        windDirection: current.winddir,
        irradiance: current.solarradiation || 0,
        cloudCover: current.cloudcover,
        uvIndex: current.uvindex,
        pressure: current.pressure,
        visibility: current.visibility,
        precipitationProbability: current.precipprob,
        precipitationAmount: current.precip,
        provider: 'Visual Crossing',
        location: { lat, lon }
      };
    }

    const forecasts: WeatherData[] = [];
    if (data.days) {
      for (const day of data.days) {
        if (day.hours) {
          for (const hour of day.hours) {
            forecasts.push({
              timestamp: new Date(`${day.datetime}T${hour.datetime}`),
              temperature: hour.temp,
              humidity: hour.humidity,
              windSpeed: hour.windspeed,
              windDirection: hour.winddir,
              irradiance: hour.solarradiation || 0,
              cloudCover: hour.cloudcover,
              uvIndex: hour.uvindex,
              pressure: hour.pressure,
              visibility: hour.visibility,
              precipitationProbability: hour.precipprob,
              precipitationAmount: hour.precip,
              provider: 'Visual Crossing',
              location: { lat, lon }
            });
          }
        }
      }
    }

    return forecasts;
  }

  private parseMeomaticsData(data: any, lat: number, lon: number, type: string): WeatherData | WeatherData[] | null {
    // Generate realistic demo data for Meteomatics
    const now = new Date();
    
    if (type === 'current') {
      return {
        timestamp: now,
        temperature: 25 + Math.sin(now.getHours() / 24 * Math.PI * 2) * 8,
        humidity: 55 + Math.random() * 20,
        windSpeed: 8 + Math.random() * 12,
        windDirection: 180 + Math.random() * 60 - 30,
        irradiance: Math.max(0, 850 * Math.sin((now.getHours() - 6) / 12 * Math.PI)),
        cloudCover: 15 + Math.random() * 30,
        uvIndex: Math.max(0, 6 * Math.sin((now.getHours() - 6) / 12 * Math.PI)),
        pressure: 1013.25 + Math.random() * 20 - 10,
        visibility: 10 + Math.random() * 5,
        precipitationProbability: Math.random() * 20,
        precipitationAmount: 0,
        provider: 'Meteomatics Demo',
        location: { lat, lon }
      };
    }
    
    // Generate hourly/daily forecast data
    const forecasts = [];
    const count = type === 'hourly' ? 24 : 7;
    
    for (let i = 0; i < count; i++) {
      const futureTime = new Date(now.getTime() + i * (type === 'hourly' ? 3600000 : 86400000));
      const hour = futureTime.getHours();
      
      forecasts.push({
        timestamp: futureTime,
        temperature: 22 + Math.sin(hour / 24 * Math.PI * 2) * 10 + Math.random() * 4,
        humidity: 50 + Math.random() * 30,
        windSpeed: 5 + Math.random() * 15,
        windDirection: 180 + Math.random() * 120 - 60,
        irradiance: Math.max(0, 900 * Math.sin((hour - 6) / 12 * Math.PI) * (0.8 + Math.random() * 0.4)),
        cloudCover: 10 + Math.random() * 40,
        uvIndex: Math.max(0, 7 * Math.sin((hour - 6) / 12 * Math.PI)),
        pressure: 1010 + Math.random() * 30,
        visibility: 8 + Math.random() * 7,
        precipitationProbability: Math.random() * 30,
        precipitationAmount: Math.random() * 2,
        provider: 'Meteomatics Demo',
        location: { lat, lon }
      });
    }
    
    return forecasts;
  }

  // Estimate solar irradiance based on weather conditions
  private estimateIrradiance(weatherId: number, cloudCover: number, temperature: number): number {
    const maxIrradiance = 1000; // W/m²
    
    // Clear sky base irradiance
    let baseIrradiance = maxIrradiance;
    
    // Reduce based on cloud cover
    const cloudFactor = 1 - (cloudCover / 100) * 0.8;
    baseIrradiance *= cloudFactor;
    
    // Weather condition adjustments
    if (weatherId >= 200 && weatherId < 300) { // Thunderstorm
      baseIrradiance *= 0.2;
    } else if (weatherId >= 300 && weatherId < 600) { // Drizzle/Rain
      baseIrradiance *= 0.3;
    } else if (weatherId >= 600 && weatherId < 700) { // Snow
      baseIrradiance *= 0.4;
    } else if (weatherId >= 700 && weatherId < 800) { // Atmosphere (fog, etc.)
      baseIrradiance *= 0.5;
    }
    
    return Math.max(0, Math.round(baseIrradiance));
  }

  // Get enhanced forecast with multiple providers for comparison
  async getEnhancedForecast(lat: number, lon: number): Promise<{
    primary: WeatherForecast | null;
    secondary: WeatherForecast | null;
    consensus: WeatherData[];
  }> {
    const providers = ['solcast', 'openweathermap', 'visualcrossing'];
    const forecasts: (WeatherForecast | null)[] = [];
    
    for (const provider of providers) {
      const forecast = await this.getWeatherForecast(lat, lon, 7);
      forecasts.push(forecast);
    }

    // Create consensus forecast by averaging multiple sources
    const consensus = this.createConsensusForecast(forecasts.filter(f => f !== null) as WeatherForecast[]);

    return {
      primary: forecasts[0],
      secondary: forecasts[1],
      consensus
    };
  }

  private createConsensusForecast(forecasts: WeatherForecast[]): WeatherData[] {
    if (forecasts.length === 0) return [];
    
    const consensusData: WeatherData[] = [];
    const maxLength = Math.max(...forecasts.map(f => f.hourly.length));
    
    for (let i = 0; i < maxLength; i++) {
      const hourlyData = forecasts.map(f => f.hourly[i]).filter(Boolean);
      if (hourlyData.length === 0) continue;
      
      const avgData: WeatherData = {
        timestamp: hourlyData[0].timestamp,
        temperature: this.average(hourlyData.map(d => d.temperature)),
        humidity: this.average(hourlyData.map(d => d.humidity)),
        windSpeed: this.average(hourlyData.map(d => d.windSpeed)),
        windDirection: this.average(hourlyData.map(d => d.windDirection)),
        irradiance: this.average(hourlyData.map(d => d.irradiance)),
        cloudCover: this.average(hourlyData.map(d => d.cloudCover)),
        uvIndex: this.average(hourlyData.map(d => d.uvIndex)),
        pressure: this.average(hourlyData.map(d => d.pressure)),
        visibility: this.average(hourlyData.map(d => d.visibility)),
        precipitationProbability: this.average(hourlyData.map(d => d.precipitationProbability)),
        precipitationAmount: this.average(hourlyData.map(d => d.precipitationAmount)),
        provider: 'Consensus',
        location: hourlyData[0].location
      };
      
      consensusData.push(avgData);
    }
    
    return consensusData;
  }

  private average(values: number[]): number {
    return values.reduce((sum, val) => sum + val, 0) / values.length;
  }

  // Get available providers with their status
  getProviderStatus(): { name: string; available: boolean; apiKey: boolean; rateLimit: number; requests: number }[] {
    return Array.from(this.providers.entries()).map(([key, provider]) => {
      const requestData = this.requestCounts.get(key);
      return {
        name: provider.name,
        available: !!provider.apiKey,
        apiKey: !!provider.apiKey,
        rateLimit: provider.rateLimit,
        requests: requestData?.count || 0
      };
    });
  }
}

export const weatherService = new WeatherService();
export type { WeatherData, WeatherForecast };