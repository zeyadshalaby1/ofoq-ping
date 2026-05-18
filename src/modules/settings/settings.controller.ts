import { Controller, Get, Put, Post, Body, Param } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { ConfigService } from '@nestjs/config';
import { RequireRole } from '../auth/decorators/auth.decorators';
import { ApiKeyRole } from '../auth/entities/api-key.entity';
import * as fs from 'fs';
import * as path from 'path';

const getFilePath = () => {
  const dir = path.join(process.cwd(), 'data');
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  return path.join(dir, 'gemini_configs.json');
};

const readConfigs = (): Record<string, any> => {
  try {
    const filePath = getFilePath();
    if (!fs.existsSync(filePath)) return {};
    return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
  } catch (error) {
    return {};
  }
};

const writeConfigs = (configs: Record<string, any>) => {
  const filePath = getFilePath();
  fs.writeFileSync(filePath, JSON.stringify(configs, null, 2), 'utf-8');
};

interface Settings {
  general: {
    apiBaseUrl: string;
    sessionTimeout: number;
    autoReconnect: boolean;
    debugMode: boolean;
  };
  api: {
    rateLimit: number;
    rateLimitWindow: number;
    enableDocs: boolean;
  };
  notifications: {
    emailEnabled: boolean;
    notificationEmail: string;
    webhookAlerts: boolean;
  };
}

@ApiTags('settings')
@Controller('settings')
export class SettingsController {
  private settings: Settings;

  constructor(private readonly configService: ConfigService) {
    // Initialize with values from configuration (reads from .env)
    const port = this.configService.get<number>('port', 2785);

    this.settings = {
      general: {
        apiBaseUrl: `http://localhost:${port}`,
        sessionTimeout: Math.floor(this.configService.get<number>('webhook.timeout', 300000) / 60000),
        autoReconnect: this.configService.get<boolean>('engine.autoReconnect', false),
        debugMode: this.configService.get<boolean>('database.logging', false),
      },
      api: {
        rateLimit: this.configService.get<number>('api.rateLimit.mediumLimit', 100),
        rateLimitWindow: this.configService.get<number>('api.rateLimit.mediumTtl', 60000),
        enableDocs: true, // Swagger docs always enabled
      },
      notifications: {
        emailEnabled: false,
        notificationEmail: '',
        webhookAlerts: true,
      },
    };
  }

  @Get()
  @ApiOperation({ summary: 'Get application settings' })
  @ApiResponse({ status: 200, description: 'Current settings' })
  get(): Settings {
    return this.settings;
  }

  @Put()
  @RequireRole(ApiKeyRole.ADMIN)
  @ApiOperation({ summary: 'Update application settings' })
  @ApiResponse({ status: 200, description: 'Settings updated' })
  update(@Body() newSettings: Partial<Settings>): Settings {
    if (newSettings.general) {
      this.settings.general = {
        ...this.settings.general,
        ...newSettings.general,
      };
    }
    if (newSettings.api) {
      this.settings.api = { ...this.settings.api, ...newSettings.api };
    }
    if (newSettings.notifications) {
      this.settings.notifications = {
        ...this.settings.notifications,
        ...newSettings.notifications,
      };
    }
    return this.settings;
  }

  @Get('gemini/:sessionId')
  @ApiOperation({ summary: 'Get Gemini bot configuration for a session' })
  getGeminiConfig(@Param('sessionId') sessionId: string) {
    const configs = readConfigs();
    return configs[sessionId] || {
      botActive: false,
      geminiModel: 'gemini-2.5-flash',
      apiKey: 'AIzaSyDDdYo6skut2IZnWY7a-lLyG5N99DfTeG8',
      temp: 0.7,
      preset: 'custom',
      systemInstruction: '',
      botName: 'نور',
      botGender: 'female',
    };
  }

  @Post('gemini/:sessionId')
  @ApiOperation({ summary: 'Save Gemini bot configuration for a session' })
  saveGeminiConfig(@Param('sessionId') sessionId: string, @Body() body: any) {
    const configs = readConfigs();
    configs[sessionId] = {
      ...configs[sessionId],
      ...body,
    };
    writeConfigs(configs);
    return { success: true, config: configs[sessionId] };
  }
}
