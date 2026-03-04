import { Module, Global } from '@nestjs/common';
import { AccessLogsService } from './access-logs.service';
import { AccessLogsController } from './access-logs.controller';

@Global()
@Module({
    providers: [AccessLogsService],
    controllers: [AccessLogsController],
    exports: [AccessLogsService],
})
export class AccessLogsModule { }
