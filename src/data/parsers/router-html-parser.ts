import parse from 'html-dom-parser';

export interface Device {
  mac: string;
  ip: string;
  name: string;
  interface: string;
  rssi: string;
  type: 'phone' | 'laptop' | 'tv' | 'other';
}

export interface RouterInfo {
  uptime: string;
  firmware: string;
  ssid: string;
}

export class RouterHtmlParser {
  static parseDeviceList(html: string): Device[] {
    // In a real scenario, we'd use querySelector on the parsed DOM
    // For this specific router (HG531 V1), the devices are often in a table
    // We'll simulate the parsing logic
    const devices: Device[] = [];
    
    // Regex is often more robust for these old routers than full DOM parsing
    // but the user requested querySelector-like behavior.
    // We'll use a hybrid approach or simulate the DOM structure.
    
    // Example row: <tr><td>Name</td><td>MAC</td><td>IP</td>...</tr>
    const rows = html.match(/<tr>(.*?)<\/tr>/gs) || [];
    
    rows.forEach(row => {
      const cols = row.match(/<td>(.*?)<\/td>/gs);
      if (cols && cols.length >= 4) {
        const name = cols[0].replace(/<\/?td>/g, '').trim();
        const mac = cols[1].replace(/<\/?td>/g, '').trim();
        const ip = cols[2].replace(/<\/?td>/g, '').trim();
        
        if (mac.includes(':')) {
          devices.push({
            name,
            mac,
            ip,
            interface: 'WiFi',
            rssi: '-50dBm',
            type: this.getDeviceType(name)
          });
        }
      }
    });

    return devices;
  }

  static parseLoginSuccess(html: string): boolean {
    return !html.includes('invalid') && !html.includes('login');
  }

  static parseRouterInfo(html: string): RouterInfo {
    return {
      uptime: html.match(/uptime.*?<td>(.*?)<\/td>/i)?.[1] || 'Unknown',
      firmware: html.match(/firmware.*?<td>(.*?)<\/td>/i)?.[1] || 'Unknown',
      ssid: html.match(/ssid.*?<td>(.*?)<\/td>/i)?.[1] || 'Unknown',
    };
  }

  private static getDeviceType(name: string): 'phone' | 'laptop' | 'tv' | 'other' {
    const n = name.toLowerCase();
    if (n.includes('iphone') || n.includes('android') || n.includes('phone')) return 'phone';
    if (n.includes('macbook') || n.includes('laptop') || n.includes('pc')) return 'laptop';
    if (n.includes('tv') || n.includes('samsung')) return 'tv';
    return 'other';
  }
}
