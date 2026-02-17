import { TestBed } from '@angular/core/testing';
import { LoggerService } from './logger.service';

describe('LoggerService', () => {
  let service: LoggerService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LoggerService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should log messages', () => {
    spyOn(console, 'log');
    service.log('test message');
    expect(console.log).toHaveBeenCalledWith('[LOG]: test message');
  });

  it('should log errors', () => {
    spyOn(console, 'error');
    service.error('test error');
    expect(console.error).toHaveBeenCalledWith('[ERROR]: test error', undefined);
  });
});
