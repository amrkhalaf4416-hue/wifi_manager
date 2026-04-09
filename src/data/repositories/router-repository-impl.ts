import { IRouterRepository } from '../../domain/repositories/router-repository';
import { Device, RouterInfo, RouterHtmlParser } from '../parsers/router-html-parser';
import { DioClient } from '../../core/network/dio-client';

export class RouterRepository implements IRouterRepository {
  private baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  private get client() {
    return DioClient.getInstance(this.baseUrl);
  }

  async login(ip: string, user: string, pass: string): Promise<boolean> {
    const formData = new URLSearchParams();
    formData.append('username', user);
    formData.append('password', pass);
    
    try {
      const response = await this.client.post('/login.cgi', formData);
      return RouterHtmlParser.parseLoginSuccess(response.data);
    } catch (e) {
      return false;
    }
  }

  async getDevices(): Promise<Device[]> {
    const response = await this.client.get('/wlstationlist.cmd');
    return RouterHtmlParser.parseDeviceList(response.data);
  }

  async getRouterInfo(): Promise<RouterInfo> {
    const response = await this.client.get('/routerinfo.cmd');
    return RouterHtmlParser.parseRouterInfo(response.data);
  }

  async blockDevice(mac: string): Promise<void> {
    const formData = new URLSearchParams();
    formData.append('mac', mac);
    formData.append('action', 'block');
    await this.client.post('/wlmacflt.cmd', formData);
  }

  async unblockDevice(mac: string): Promise<void> {
    const formData = new URLSearchParams();
    formData.append('mac', mac);
    formData.append('action', 'unblock');
    await this.client.post('/wlmacflt.cmd', formData);
  }

  async setBandwidth(mac: string, down: number, up: number): Promise<void> {
    const formData = new URLSearchParams();
    formData.append('mac', mac);
    formData.append('down', down.toString());
    formData.append('up', up.toString());
    await this.client.post('/bandwidthctrl.cgi', formData);
  }
}
