import { Device, RouterInfo } from '../../data/parsers/router-html-parser';

export interface IRouterRepository {
  login(ip: string, user: string, pass: string): Promise<boolean>;
  getDevices(): Promise<Device[]>;
  getRouterInfo(): Promise<RouterInfo>;
  blockDevice(mac: string): Promise<void>;
  unblockDevice(mac: string): Promise<void>;
  setBandwidth(mac: string, down: number, up: number): Promise<void>;
}
