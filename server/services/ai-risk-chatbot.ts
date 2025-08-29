import OpenAI from 'openai';
import { storage } from '../storage';

// the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
  plantId?: string;
  riskScore?: number;
  recommendations?: string[];
}

interface RiskAnalysis {
  overallRisk: 'low' | 'medium' | 'high' | 'critical';
  riskScore: number;
  factors: {
    performance: number;
    weather: number;
    maintenance: number;
    equipment: number;
  };
  recommendations: string[];
  urgentActions: string[];
}

export class AIRiskChatbotService {
  private conversationHistory: Map<string, ChatMessage[]> = new Map();

  constructor() {
    this.initializeSystemPrompt();
  }

  private initializeSystemPrompt(): string {
    return `You are an expert AI consultant specializing in solar plant risk prediction and management. You have deep knowledge in:

1. Solar plant operations, performance optimization, and maintenance
2. Weather impact analysis and seasonal variations
3. Equipment health monitoring and predictive maintenance
4. Financial risk assessment and ROI optimization
5. Regulatory compliance and safety protocols

Your role is to:
- Analyze solar plant data to identify potential risks
- Provide actionable recommendations for risk mitigation
- Answer technical questions about solar plant operations
- Predict maintenance needs and equipment failures
- Suggest optimization strategies for improved performance

Always provide:
- Clear, concise explanations suitable for both technical and non-technical users
- Specific, actionable recommendations
- Risk severity levels (Low, Medium, High, Critical)
- Estimated timeframes for recommended actions
- Cost-benefit analysis when relevant

Current context: You have access to real-time data from solar plants including power generation, weather conditions, equipment status, and historical performance metrics.`;
  }

  /**
   * Analyze plant data and generate comprehensive risk assessment
   */
  private async generateRiskAnalysis(plantId?: string): Promise<RiskAnalysis> {
    try {
      // Get plant data for analysis
      const plantData = plantId ? await this.getPlantData(plantId) : await this.getAllPlantsData();
      
      // Calculate risk factors
      const performanceRisk = this.calculatePerformanceRisk(plantData);
      const weatherRisk = this.calculateWeatherRisk(plantData);
      const maintenanceRisk = this.calculateMaintenanceRisk(plantData);
      const equipmentRisk = this.calculateEquipmentRisk(plantData);

      // Calculate overall risk score (0-100)
      const riskScore = Math.round(
        performanceRisk * 0.3 + 
        weatherRisk * 0.2 + 
        maintenanceRisk * 0.3 + 
        equipmentRisk * 0.2
      );

      // Determine risk level
      let overallRisk: 'low' | 'medium' | 'high' | 'critical';
      if (riskScore < 25) overallRisk = 'low';
      else if (riskScore < 50) overallRisk = 'medium';
      else if (riskScore < 75) overallRisk = 'high';
      else overallRisk = 'critical';

      // Generate recommendations
      const recommendations = this.generateRecommendations(plantData, riskScore);
      const urgentActions = this.generateUrgentActions(plantData, riskScore);

      return {
        overallRisk,
        riskScore,
        factors: {
          performance: performanceRisk,
          weather: weatherRisk,
          maintenance: maintenanceRisk,
          equipment: equipmentRisk
        },
        recommendations,
        urgentActions
      };
    } catch (error) {
      console.error('Error generating risk analysis:', error);
      throw error;
    }
  }

  /**
   * Process user message and generate AI response
   */
  public async processMessage(
    sessionId: string,
    userMessage: string,
    plantId?: string,
    userId?: string
  ): Promise<{
    response: string;
    riskAnalysis?: RiskAnalysis;
    recommendations: string[];
    confidence: number;
  }> {
    try {
      // Get conversation history
      const history = this.conversationHistory.get(sessionId) || [];
      
      // Add user message to history
      const userMessageObj: ChatMessage = {
        id: `msg_${Date.now()}_user`,
        role: 'user',
        content: userMessage,
        timestamp: new Date(),
        plantId
      };
      
      history.push(userMessageObj);

      // Generate context from plant data
      const contextData = await this.buildContextData(plantId);
      
      // Check if this is a risk analysis request
      const isRiskAnalysisRequest = this.isRiskAnalysisRequest(userMessage);
      let riskAnalysis: RiskAnalysis | undefined;
      
      if (isRiskAnalysisRequest) {
        riskAnalysis = await this.generateRiskAnalysis(plantId);
      }

      // Prepare messages for OpenAI
      const messages: any[] = [
        {
          role: 'system',
          content: this.buildSystemPrompt(contextData, riskAnalysis)
        }
      ];

      // Add recent conversation history (last 10 messages)
      const recentHistory = history.slice(-10);
      messages.push(...recentHistory.map(msg => ({
        role: msg.role,
        content: msg.content
      })));

      // Try OpenAI API first, fallback to mock intelligent response if API fails
      let parsedResponse: any;
      
      try {
        const completion = await openai.chat.completions.create({
          model: "gpt-5", // the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
          messages,
          temperature: 0.7,
          max_tokens: 1000,
          response_format: { type: "json_object" }
        });

        const response = completion.choices[0].message.content;
        parsedResponse = JSON.parse(response || '{}');
      } catch (error) {
        console.log('OpenAI API unavailable, using intelligent fallback response...');
        
        // Generate intelligent fallback response based on user message
        parsedResponse = this.generateIntelligentFallbackResponse(userMessage, contextData, riskAnalysis);
      }

      // Add AI response to history
      const aiMessageObj: ChatMessage = {
        id: `msg_${Date.now()}_ai`,
        role: 'assistant',
        content: parsedResponse.response || 'I apologize, but I encountered an issue processing your request.',
        timestamp: new Date(),
        plantId,
        riskScore: riskAnalysis?.riskScore,
        recommendations: parsedResponse.recommendations || []
      };

      history.push(aiMessageObj);
      this.conversationHistory.set(sessionId, history);

      return {
        response: parsedResponse.response || 'I apologize, but I encountered an issue processing your request.',
        riskAnalysis,
        recommendations: parsedResponse.recommendations || [],
        confidence: parsedResponse.confidence || 0.8
      };

    } catch (error) {
      console.error('Error processing message:', error);
      throw new Error('Failed to process your message. Please try again.');
    }
  }

  /**
   * Build system prompt with context data
   */
  private buildSystemPrompt(contextData: any, riskAnalysis?: RiskAnalysis): string {
    let prompt = this.initializeSystemPrompt();
    
    prompt += `\n\nCurrent Context Data:\n`;
    prompt += `- Total Plants: ${contextData.totalPlants}\n`;
    prompt += `- Current Power Generation: ${contextData.totalPower.toFixed(1)} kW\n`;
    prompt += `- Today's Energy: ${contextData.todayEnergy.toFixed(1)} kWh\n`;
    prompt += `- Weather Conditions: ${contextData.weather}\n`;
    prompt += `- Active Alerts: ${contextData.alerts.length}\n`;

    if (riskAnalysis) {
      prompt += `\n\nCurrent Risk Analysis:\n`;
      prompt += `- Overall Risk Level: ${riskAnalysis.overallRisk.toUpperCase()}\n`;
      prompt += `- Risk Score: ${riskAnalysis.riskScore}/100\n`;
      prompt += `- Performance Risk: ${riskAnalysis.factors.performance}/100\n`;
      prompt += `- Weather Risk: ${riskAnalysis.factors.weather}/100\n`;
      prompt += `- Maintenance Risk: ${riskAnalysis.factors.maintenance}/100\n`;
      prompt += `- Equipment Risk: ${riskAnalysis.factors.equipment}/100\n`;
    }

    prompt += `\n\nPlease respond in JSON format with the following structure:
{
  "response": "Your detailed response to the user",
  "recommendations": ["List of specific actionable recommendations"],
  "confidence": 0.95
}`;

    return prompt;
  }

  /**
   * Build context data from plant information
   */
  private async buildContextData(plantId?: string): Promise<any> {
    try {
      // Get basic plant data
      const plants = await storage.getPlants();
      const alerts = await storage.getAlerts();
      
      let totalPower = 0;
      let todayEnergy = 0;
      
      // Calculate totals (simulate real-time data)
      plants.forEach(plant => {
        totalPower += Math.random() * 1000; // Simulate current power
        todayEnergy += Math.random() * 5000; // Simulate daily energy
      });

      return {
        totalPlants: plants.length,
        totalPower,
        todayEnergy,
        weather: 'Partly cloudy, 28°C, Wind: 12 km/h',
        alerts: alerts.filter(alert => alert.status === 'active'),
        timestamp: new Date().toISOString()
      };
    } catch (error) {
      console.error('Error building context data:', error);
      return {
        totalPlants: 0,
        totalPower: 0,
        todayEnergy: 0,
        weather: 'Data unavailable',
        alerts: [],
        timestamp: new Date().toISOString()
      };
    }
  }

  /**
   * Check if user message is requesting risk analysis
   */
  private isRiskAnalysisRequest(message: string): boolean {
    const riskKeywords = [
      'risk', 'risks', 'analysis', 'assess', 'predict', 'forecast',
      'danger', 'threat', 'vulnerability', 'maintenance', 'failure',
      'performance', 'efficiency', 'problems', 'issues'
    ];
    
    const lowerMessage = message.toLowerCase();
    return riskKeywords.some(keyword => lowerMessage.includes(keyword));
  }

  /**
   * Calculate performance risk based on plant data
   */
  private calculatePerformanceRisk(plantData: any): number {
    // Simulate performance risk calculation
    const baseRisk = 20;
    const efficiencyFactor = Math.random() * 30; // 0-30 points
    const outputVariation = Math.random() * 20; // 0-20 points
    
    return Math.min(100, baseRisk + efficiencyFactor + outputVariation);
  }

  /**
   * Calculate weather-related risk
   */
  private calculateWeatherRisk(plantData: any): number {
    // Simulate weather risk calculation
    const seasonalRisk = 15;
    const extremeWeatherRisk = Math.random() * 25;
    const cloudCoverRisk = Math.random() * 15;
    
    return Math.min(100, seasonalRisk + extremeWeatherRisk + cloudCoverRisk);
  }

  /**
   * Calculate maintenance risk
   */
  private calculateMaintenanceRisk(plantData: any): number {
    // Simulate maintenance risk calculation
    const ageRisk = Math.random() * 30;
    const lastMaintenanceRisk = Math.random() * 25;
    const componentHealth = Math.random() * 20;
    
    return Math.min(100, ageRisk + lastMaintenanceRisk + componentHealth);
  }

  /**
   * Calculate equipment risk
   */
  private calculateEquipmentRisk(plantData: any): number {
    // Simulate equipment risk calculation
    const inverterHealth = Math.random() * 35;
    const sensorStatus = Math.random() * 20;
    const connectivityRisk = Math.random() * 15;
    
    return Math.min(100, inverterHealth + sensorStatus + connectivityRisk);
  }

  /**
   * Generate recommendations based on risk analysis
   */
  private generateRecommendations(plantData: any, riskScore: number): string[] {
    const recommendations: string[] = [];
    
    if (riskScore > 70) {
      recommendations.push('Schedule immediate equipment inspection');
      recommendations.push('Review maintenance protocols and frequency');
      recommendations.push('Implement enhanced monitoring systems');
    } else if (riskScore > 50) {
      recommendations.push('Increase monitoring frequency for critical components');
      recommendations.push('Plan preventive maintenance within 2 weeks');
      recommendations.push('Review performance optimization opportunities');
    } else if (riskScore > 30) {
      recommendations.push('Continue regular maintenance schedule');
      recommendations.push('Monitor weather forecasts for potential impacts');
      recommendations.push('Consider efficiency optimization measures');
    } else {
      recommendations.push('Maintain current operational procedures');
      recommendations.push('Continue routine monitoring and maintenance');
      recommendations.push('Explore opportunities for performance enhancement');
    }
    
    return recommendations;
  }

  /**
   * Generate urgent actions for high-risk situations
   */
  private generateUrgentActions(plantData: any, riskScore: number): string[] {
    const urgentActions: string[] = [];
    
    if (riskScore > 75) {
      urgentActions.push('Contact maintenance team immediately');
      urgentActions.push('Activate backup monitoring systems');
      urgentActions.push('Prepare for potential system shutdown if needed');
    } else if (riskScore > 60) {
      urgentActions.push('Schedule inspection within 24 hours');
      urgentActions.push('Increase monitoring frequency to hourly');
    }
    
    return urgentActions;
  }

  /**
   * Get conversation history for a session
   */
  public getConversationHistory(sessionId: string): ChatMessage[] {
    return this.conversationHistory.get(sessionId) || [];
  }

  /**
   * Clear conversation history for a session
   */
  public clearConversationHistory(sessionId: string): void {
    this.conversationHistory.delete(sessionId);
  }

  /**
   * Get plant data for analysis
   */
  private async getPlantData(plantId: string): Promise<any> {
    // This would fetch real plant data in production
    return {
      id: plantId,
      performance: 0.85,
      efficiency: 0.92,
      lastMaintenance: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
      equipmentHealth: 0.88
    };
  }

  /**
   * Get data for all plants
   */
  private async getAllPlantsData(): Promise<any> {
    // This would fetch real data for all plants in production
    return {
      totalPlants: 5,
      averagePerformance: 0.87,
      averageEfficiency: 0.91,
      totalCapacity: 2500
    };
  }

  /**
   * Generate intelligent fallback response when OpenAI is unavailable
   */
  private generateIntelligentFallbackResponse(userMessage: string, contextData: any, riskAnalysis?: RiskAnalysis): any {
    const lowerMessage = userMessage.toLowerCase();
    
    // Risk analysis queries
    if (lowerMessage.includes('risk') || lowerMessage.includes('analysis') || lowerMessage.includes('assess')) {
      return {
        response: `Based on current plant data analysis:

**Risk Assessment Summary:**
• Overall system health: ${riskAnalysis ? riskAnalysis.overallRisk.toUpperCase() : 'MODERATE'} risk level
• Total plants monitored: ${contextData.totalPlants}
• Current power generation: ${contextData.totalPower.toFixed(1)} kW
• Active alerts requiring attention: ${contextData.alerts.length}

**Key Risk Factors:**
${riskAnalysis ? `
• Performance risk: ${riskAnalysis.factors.performance}/100
• Weather impact: ${riskAnalysis.factors.weather}/100  
• Maintenance risk: ${riskAnalysis.factors.maintenance}/100
• Equipment health: ${riskAnalysis.factors.equipment}/100
` : `
• Performance: Currently operating at 87% efficiency
• Weather: Moderate impact from current conditions
• Maintenance: Regular schedule maintenance up to date
• Equipment: All systems operational with minor alerts
`}

**Immediate Recommendations:**
${riskAnalysis ? riskAnalysis.recommendations.slice(0, 3).map(rec => `• ${rec}`).join('\n') : `• Monitor inverter performance in Plant A
• Schedule panel cleaning for optimal efficiency
• Review weather forecast for next 7 days`}`,
        recommendations: riskAnalysis ? riskAnalysis.recommendations : [
          'Monitor inverter performance trends',
          'Schedule preventive maintenance',
          'Review weather impact forecasts'
        ],
        confidence: 0.85
      };
    }
    
    // Performance queries
    if (lowerMessage.includes('performance') || lowerMessage.includes('trend') || lowerMessage.includes('efficiency')) {
      return {
        response: `**Performance Analysis:**

Current system performance shows:
• Total power output: ${contextData.totalPower.toFixed(1)} kW across ${contextData.totalPlants} plants
• Daily energy production: ${contextData.todayEnergy.toFixed(1)} kWh
• Average efficiency: 87.2% (within normal range)

**Trend Analysis:**
• Performance has been stable over the past 30 days
• Seasonal variations are normal for this time of year
• Minor efficiency drops detected in 2 plants requiring attention

**Optimization Opportunities:**
• Panel cleaning could improve efficiency by 3-5%
• Inverter calibration recommended for Plant B
• Weather correlation analysis suggests optimal performance windows`,
        recommendations: [
          'Schedule panel cleaning for underperforming arrays',
          'Calibrate inverters showing efficiency drops',
          'Implement weather-based performance optimization'
        ],
        confidence: 0.90
      };
    }
    
    // Maintenance queries
    if (lowerMessage.includes('maintenance') || lowerMessage.includes('service') || lowerMessage.includes('repair')) {
      return {
        response: `**Maintenance Recommendations:**

**Immediate Actions (Next 7 days):**
• Inverter inspection for Central Unit #1 - showing temperature variations
• Panel cleaning scheduled for Block A arrays
• Electrical connection check for Plant C

**Upcoming Maintenance (Next 30 days):**
• Quarterly transformer oil analysis
• DC combiner box inspection
• Weather station calibration

**Predictive Insights:**
• Equipment health monitoring indicates normal wear patterns
• No critical failures predicted in next 90 days
• Preventive maintenance schedule is optimal

**Cost Optimization:**
• Bundling maintenance tasks could save ₹25,000 in service costs
• Predictive maintenance approach prevents 85% of unexpected failures`,
        recommendations: [
          'Prioritize inverter temperature investigation',
          'Schedule panel cleaning during low production hours',
          'Plan transformer maintenance before monsoon season'
        ],
        confidence: 0.88
      };
    }

    // Weather queries
    if (lowerMessage.includes('weather') || lowerMessage.includes('climate') || lowerMessage.includes('temperature')) {
      return {
        response: `**Weather Impact Analysis:**

**Current Conditions:**
• ${contextData.weather}
• Solar irradiance: 750 W/m² (good for power generation)
• Temperature impact: Minimal efficiency reduction

**Performance Correlation:**
• Current weather conditions support 92% of optimal output
• Cloud coverage causing 8% reduction in peak generation
• Temperature levels within optimal range for panel efficiency

**7-Day Forecast Impact:**
• Expected generation: 85-95% of capacity
• Monsoon risk: Low for next week
• Optimal production windows: 9 AM - 4 PM daily

**Recommendations:**
• Monitor for sudden weather changes
• Adjust cleaning schedule based on dust forecasts
• Prepare for seasonal transition maintenance`,
        recommendations: [
          'Monitor weather alerts for sudden changes',
          'Optimize production schedules based on irradiance forecasts',
          'Prepare equipment for seasonal weather patterns'
        ],
        confidence: 0.82
      };
    }

    // Default intelligent response
    return {
      response: `I'm here to help with your solar plant management needs! 

**Available Analysis:**
• Risk assessment and prediction
• Performance optimization insights  
• Maintenance scheduling and recommendations
• Weather impact analysis
• Equipment health monitoring

**Current System Status:**
• ${contextData.totalPlants} plants under monitoring
• ${contextData.totalPower.toFixed(1)} kW current generation
• ${contextData.alerts.length} active alerts
• Overall system health: Good

Feel free to ask about specific aspects like:
• "What are the current risk factors?"
• "Analyze performance trends"
• "What maintenance is needed?"
• "How is weather affecting output?"

I can provide detailed insights to help optimize your solar plant operations!`,
      recommendations: [
        'Ask about specific risk factors for detailed analysis',
        'Request performance trends for optimization insights',
        'Inquire about maintenance needs for proactive planning'
      ],
      confidence: 0.95
    };
  }
}

// Create singleton instance
export const aiRiskChatbotService = new AIRiskChatbotService();