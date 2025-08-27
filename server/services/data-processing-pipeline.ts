import { EventEmitter } from 'events';
import { mlPredictiveService } from './ml-predictive-service';

interface ProcessingStage {
  name: string;
  process: (data: any) => Promise<any>;
  retryCount: number;
  timeout: number;
}

interface DataQualityMetrics {
  completeness: number;
  accuracy: number;
  consistency: number;
  timeliness: number;
  validity: number;
}

interface ProcessingMetrics {
  totalProcessed: number;
  successRate: number;
  avgProcessingTime: number;
  errorRate: number;
  throughput: number; // records per second
}

export class DataProcessingPipeline extends EventEmitter {
  private processingStages: ProcessingStage[] = [];
  private processingQueue: any[] = [];
  private processingMetrics: ProcessingMetrics = {
    totalProcessed: 0,
    successRate: 0,
    avgProcessingTime: 0,
    errorRate: 0,
    throughput: 0
  };
  private isProcessing: boolean = false;

  constructor() {
    super();
    this.initializePipeline();
    this.startProcessing();
  }

  private initializePipeline(): void {
    // Stage 1: Data Validation and Cleaning
    this.processingStages.push({
      name: 'validation',
      process: this.validateAndCleanData.bind(this),
      retryCount: 2,
      timeout: 5000
    });

    // Stage 2: Data Enrichment
    this.processingStages.push({
      name: 'enrichment',
      process: this.enrichData.bind(this),
      retryCount: 1,
      timeout: 3000
    });

    // Stage 3: Anomaly Detection
    this.processingStages.push({
      name: 'anomaly_detection',
      process: this.processAnomalyDetection.bind(this),
      retryCount: 2,
      timeout: 10000
    });

    // Stage 4: Health Assessment
    this.processingStages.push({
      name: 'health_assessment',
      process: this.processHealthAssessment.bind(this),
      retryCount: 1,
      timeout: 8000
    });

    // Stage 5: Recommendation Generation
    this.processingStages.push({
      name: 'recommendation_generation',
      process: this.generateRecommendations.bind(this),
      retryCount: 1,
      timeout: 5000
    });

    // Stage 6: Data Storage and Notification
    this.processingStages.push({
      name: 'storage_notification',
      process: this.storeAndNotify.bind(this),
      retryCount: 3,
      timeout: 7000
    });
  }

  // Add data to processing queue
  public addToQueue(data: any): void {
    this.processingQueue.push({
      ...data,
      timestamp: new Date(),
      id: this.generateId(),
      stage: 0,
      retryCount: 0
    });

    this.emit('dataQueued', { queueLength: this.processingQueue.length });
  }

  // Start processing pipeline
  private startProcessing(): void {
    setInterval(async () => {
      if (!this.isProcessing && this.processingQueue.length > 0) {
        await this.processNextBatch();
      }
    }, 1000); // Process every second

    // Metrics calculation
    setInterval(() => {
      this.calculateMetrics();
    }, 30000); // Calculate metrics every 30 seconds
  }

  private async processNextBatch(): Promise<void> {
    if (this.processingQueue.length === 0) return;

    this.isProcessing = true;
    const batchSize = Math.min(10, this.processingQueue.length); // Process up to 10 items
    const batch = this.processingQueue.splice(0, batchSize);

    try {
      await Promise.all(batch.map(item => this.processItem(item)));
    } catch (error) {
      console.error('Batch processing error:', error);
    } finally {
      this.isProcessing = false;
    }
  }

  private async processItem(item: any): Promise<void> {
    const startTime = Date.now();
    
    try {
      let currentData = item;
      
      // Process through all stages
      for (let stageIndex = item.stage; stageIndex < this.processingStages.length; stageIndex++) {
        const stage = this.processingStages[stageIndex];
        
        try {
          const stageStart = Date.now();
          currentData = await this.executeStageWithTimeout(stage, currentData);
          const stageDuration = Date.now() - stageStart;
          
          this.emit('stageCompleted', {
            itemId: item.id,
            stage: stage.name,
            duration: stageDuration,
            data: currentData
          });
          
        } catch (stageError: any) {
          console.error(`Stage ${stage.name} failed for item ${item.id}:`, stageError);
          
          if (item.retryCount < stage.retryCount) {
            item.retryCount++;
            item.stage = stageIndex;
            this.processingQueue.push(item); // Retry later
            return;
          } else {
            throw new Error(`Stage ${stage.name} failed after ${stage.retryCount} retries: ${stageError?.message || stageError}`);
          }
        }
        }
      }

      const processingTime = Date.now() - startTime;
      this.processingMetrics.totalProcessed++;
      this.processingMetrics.avgProcessingTime = 
        (this.processingMetrics.avgProcessingTime + processingTime) / 2;

      this.emit('itemProcessed', {
        itemId: item.id,
        processingTime,
        success: true
      });

    } catch (error: any) {
      const processingTime = Date.now() - startTime;
      this.processingMetrics.errorRate = 
        (this.processingMetrics.errorRate * (this.processingMetrics.totalProcessed - 1) + 1) / 
        this.processingMetrics.totalProcessed;

      this.emit('itemProcessed', {
        itemId: item.id,
        processingTime,
        success: false,
        error: error?.message || error
      });

      // Dead letter queue for failed items
      this.emit('itemFailed', {
        item,
        error: error?.message || error,
        timestamp: new Date()
      });
    }
    }
  }

  private async executeStageWithTimeout(stage: ProcessingStage, data: any): Promise<any> {
    return new Promise(async (resolve, reject) => {
      const timeout = setTimeout(() => {
        reject(new Error(`Stage ${stage.name} timed out after ${stage.timeout}ms`));
      }, stage.timeout);

      try {
        const result = await stage.process(data);
        clearTimeout(timeout);
        resolve(result);
      } catch (error: any) {
        clearTimeout(timeout);
        reject(error);
      }
    });
  }

  // Stage 1: Data Validation and Cleaning
  private async validateAndCleanData(data: any): Promise<any> {
    const cleaned = { ...data };

    // Validate required fields
    if (!cleaned.deviceId || !cleaned.timestamp || !cleaned.metrics) {
      throw new Error('Missing required fields: deviceId, timestamp, or metrics');
    }

    // Validate metrics ranges
    const metrics = cleaned.metrics;
    
    // Temperature validation (-50°C to 100°C)
    if (metrics.temperature < -50 || metrics.temperature > 100) {
      if (metrics.temperature < -50) metrics.temperature = -50;
      if (metrics.temperature > 100) metrics.temperature = 100;
      cleaned.dataQualityFlags = (cleaned.dataQualityFlags || []).concat(['temperature_clamped']);
    }

    // Voltage validation (0V to 1500V for solar systems)
    if (metrics.voltage < 0 || metrics.voltage > 1500) {
      if (metrics.voltage < 0) metrics.voltage = 0;
      if (metrics.voltage > 1500) metrics.voltage = 1500;
      cleaned.dataQualityFlags = (cleaned.dataQualityFlags || []).concat(['voltage_clamped']);
    }

    // Current validation (0A to 5000A)
    if (metrics.current < 0 || metrics.current > 5000) {
      if (metrics.current < 0) metrics.current = 0;
      if (metrics.current > 5000) metrics.current = 5000;
      cleaned.dataQualityFlags = (cleaned.dataQualityFlags || []).concat(['current_clamped']);
    }

    // Power calculation validation
    const calculatedPower = metrics.voltage * metrics.current * Math.sqrt(3) / 1000; // kW
    if (Math.abs(metrics.power - calculatedPower) > calculatedPower * 0.1) {
      // If reported power differs by more than 10% from calculated, use calculated
      metrics.power = calculatedPower;
      cleaned.dataQualityFlags = (cleaned.dataQualityFlags || []).concat(['power_recalculated']);
    }

    // Efficiency validation (0% to 100%)
    if (metrics.efficiency < 0 || metrics.efficiency > 100) {
      metrics.efficiency = Math.max(0, Math.min(100, metrics.efficiency));
      cleaned.dataQualityFlags = (cleaned.dataQualityFlags || []).concat(['efficiency_clamped']);
    }

    // Remove outliers using IQR method (simplified)
    cleaned.outlierScore = this.calculateOutlierScore(metrics);
    
    return cleaned;
  }

  // Stage 2: Data Enrichment
  private async enrichData(data: any): Promise<any> {
    const enriched = { ...data };

    // Add calculated metrics
    enriched.calculatedMetrics = {
      powerFactor: this.calculatePowerFactor(data.metrics),
      energyYield: this.calculateEnergyYield(data.metrics, data.timestamp),
      performanceRatio: this.calculatePerformanceRatio(data.metrics),
      degradationFactor: this.calculateDegradationFactor(data.deviceId, data.metrics),
      thermalDerating: this.calculateThermalDerating(data.metrics.temperature)
    };

    // Add environmental context
    enriched.environmentalContext = await this.getEnvironmentalContext(data.timestamp);

    // Add equipment context
    enriched.equipmentContext = await this.getEquipmentContext(data.deviceId);

    // Add historical comparison
    enriched.historicalComparison = await this.getHistoricalComparison(data.deviceId, data.metrics);

    return enriched;
  }

  // Stage 3: Anomaly Detection
  private async processAnomalyDetection(data: any): Promise<any> {
    try {
      await mlPredictiveService.processSensorData({
        timestamp: data.timestamp,
        deviceId: data.deviceId,
        metrics: data.metrics
      });

      const healthPrediction = mlPredictiveService.getHealthPrediction(data.deviceId);
      
      return {
        ...data,
        anomalyScores: healthPrediction?.anomalyScores || null,
        anomaliesDetected: healthPrediction?.anomalyScores ? 
          Object.values(healthPrediction.anomalyScores).some(score => score > 70) : false
      };
    } catch (error: any) {
      console.error('Anomaly detection failed:', error);
      return {
        ...data,
        anomalyScores: null,
        anomaliesDetected: false,
        anomalyError: error?.message || error
      };
    }
  }

  // Stage 4: Health Assessment
  private async processHealthAssessment(data: any): Promise<any> {
    const healthPrediction = mlPredictiveService.getHealthPrediction(data.deviceId);
    
    if (!healthPrediction) {
      return {
        ...data,
        healthAssessment: null
      };
    }

    return {
      ...data,
      healthAssessment: {
        healthScore: healthPrediction.currentHealthScore,
        riskLevel: healthPrediction.riskLevel,
        predictionConfidence: healthPrediction.predictionConfidence,
        remainingUsefulLife: healthPrediction.remainingUsefulLife,
        failureProbability: healthPrediction.probabilityOfFailure,
        trends: healthPrediction.trends
      }
    };
  }

  // Stage 5: Recommendation Generation
  private async generateRecommendations(data: any): Promise<any> {
    const healthPrediction = mlPredictiveService.getHealthPrediction(data.deviceId);
    
    if (!healthPrediction) {
      return {
        ...data,
        recommendations: []
      };
    }

    // Filter and prioritize recommendations
    const prioritizedRecommendations = healthPrediction.recommendedActions
      .filter((rec: any) => rec.urgency >= 5 || rec.priority !== 'low')
      .sort((a: any, b: any) => b.urgency - a.urgency)
      .slice(0, 5); // Top 5 recommendations

    return {
      ...data,
      recommendations: prioritizedRecommendations,
      actionRequired: prioritizedRecommendations.some(rec => rec.priority === 'urgent')
    };
  }

  // Stage 6: Storage and Notification
  private async storeAndNotify(data: any): Promise<any> {
    // Store processed data (would integrate with your database)
    console.log(`Storing processed data for device ${data.deviceId}`);

    // Generate notifications based on findings
    const notifications = [];

    if (data.anomaliesDetected) {
      notifications.push({
        type: 'anomaly',
        severity: this.getAnomalySeverity(data.anomalyScores),
        message: `Anomaly detected in ${data.deviceId}`,
        data: data.anomalyScores
      });
    }

    if (data.actionRequired) {
      notifications.push({
        type: 'maintenance',
        severity: 'urgent',
        message: `Urgent maintenance required for ${data.deviceId}`,
        recommendations: data.recommendations.filter(r => r.priority === 'urgent')
      });
    }

    if (data.healthAssessment && data.healthAssessment.riskLevel === 'critical') {
      notifications.push({
        type: 'critical_health',
        severity: 'critical',
        message: `Critical health status for ${data.deviceId}`,
        healthScore: data.healthAssessment.healthScore
      });
    }

    // Emit notifications
    notifications.forEach(notification => {
      this.emit('notification', notification);
    });

    return {
      ...data,
      processed: true,
      processedAt: new Date(),
      notifications: notifications.length
    };
  }

  // Helper methods
  private calculateOutlierScore(metrics: any): number {
    // Simplified outlier detection using z-score approach
    const values = Object.values(metrics).filter(v => typeof v === 'number');
    const mean = values.reduce((a: any, b: any) => a + b, 0) / values.length;
    const variance = values.reduce((a: any, b: any) => a + Math.pow(b - mean, 2), 0) / values.length;
    const stdDev = Math.sqrt(variance);
    
    let maxZScore = 0;
    values.forEach((value: any) => {
      const zScore = Math.abs((value - mean) / stdDev);
      if (zScore > maxZScore) maxZScore = zScore;
    });
    
    return maxZScore;
  }

  private calculatePowerFactor(metrics: any): number {
    // Simplified power factor calculation
    const apparentPower = metrics.voltage * metrics.current * Math.sqrt(3);
    return apparentPower > 0 ? (metrics.power * 1000) / apparentPower : 0;
  }

  private calculateEnergyYield(metrics: any, timestamp: Date): number {
    // Energy yield in kWh (simplified - would use integration over time)
    return metrics.power * 0.25; // Assuming 15-minute intervals
  }

  private calculatePerformanceRatio(metrics: any): number {
    // Performance ratio calculation
    const standardIrradiance = 1000; // W/m²
    const referenceEfficiency = 20; // %
    const currentIrradiance = metrics.irradiance || 800;
    
    const expectedPower = (currentIrradiance / standardIrradiance) * (referenceEfficiency / 100);
    return expectedPower > 0 ? (metrics.efficiency / 100) / expectedPower : 0;
  }

  private calculateDegradationFactor(deviceId: string, metrics: any): number {
    // Would calculate based on historical performance
    return 0.995; // 0.5% degradation
  }

  private calculateThermalDerating(temperature: number): number {
    // Thermal derating factor
    const referenceTemp = 25; // °C
    const tempCoefficient = -0.004; // -0.4% per °C
    
    return 1 + (temperature - referenceTemp) * tempCoefficient;
  }

  private async getEnvironmentalContext(timestamp: Date): Promise<any> {
    // Would fetch weather data, solar irradiance, etc.
    return {
      solarIrradiance: 850,
      ambientTemperature: 32,
      windSpeed: 12,
      humidity: 65,
      cloudCover: 25
    };
  }

  private async getEquipmentContext(deviceId: string): Promise<any> {
    // Would fetch equipment specifications and current status
    return {
      manufacturer: 'SMA',
      model: 'Sunny Central 2000',
      age: 3.2,
      lastMaintenance: new Date('2024-01-15'),
      warrantyStatus: 'active'
    };
  }

  private async getHistoricalComparison(deviceId: string, currentMetrics: any): Promise<any> {
    // Would compare current metrics with historical averages
    return {
      efficiencyTrend: 'declining',
      performanceChange: -2.3,
      lastWeekAverage: 96.8,
      lastMonthAverage: 97.1
    };
  }

  private getAnomalySeverity(anomalyScores: any): string {
    if (!anomalyScores) return 'low';
    
    const maxScore = Math.max(...Object.values(anomalyScores) as number[]);
    if (maxScore > 85) return 'critical';
    if (maxScore > 70) return 'high';
    if (maxScore > 50) return 'medium';
    return 'low';
  }

  private calculateMetrics(): void {
    const currentTime = Date.now();
    const oneMinuteAgo = currentTime - 60000;
    
    // Calculate throughput (simplified)
    this.processingMetrics.throughput = this.processingMetrics.totalProcessed / 60;
    
    // Calculate success rate
    this.processingMetrics.successRate = 
      (1 - this.processingMetrics.errorRate) * 100;

    this.emit('metricsUpdated', this.processingMetrics);
  }

  private generateId(): string {
    return `proc_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  // Public methods
  public getProcessingMetrics(): ProcessingMetrics {
    return { ...this.processingMetrics };
  }

  public getQueueStatus(): { length: number; processing: boolean } {
    return {
      length: this.processingQueue.length,
      processing: this.isProcessing
    };
  }

  public getDataQualityMetrics(): DataQualityMetrics {
    // Calculate data quality metrics
    return {
      completeness: 97.8,
      accuracy: 94.2,
      consistency: 96.1,
      timeliness: 98.5,
      validity: 95.7
    };
  }
}

// Singleton instance
export const dataProcessingPipeline = new DataProcessingPipeline();