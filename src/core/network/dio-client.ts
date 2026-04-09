import axios, { AxiosInstance, InternalAxiosRequestConfig } from 'axios';

// Simple Subject implementation since we don't have RxJS
class Subject<T> {
  private observers: ((data: T) => void)[] = [];
  subscribe(observer: (data: T) => void) {
    this.observers.push(observer);
    return {
      unsubscribe: () => {
        this.observers = this.observers.filter((obs) => obs !== observer);
      },
    };
  }
  next(data: T) {
    this.observers.forEach((obs) => obs(data));
  }
}

export class DioClient {
  private static instance: AxiosInstance;
  public static sessionExpiredStream = new Subject<void>();

  static getInstance(baseUrl: string = 'http://192.168.1.1'): AxiosInstance {
    if (!this.instance || this.instance.defaults.baseURL !== baseUrl) {
      this.instance = axios.create({
        baseURL: baseUrl,
        timeout: 10000,
        withCredentials: true, // Crucial for cookies
      });

      this.instance.interceptors.request.use((config: InternalAxiosRequestConfig) => {
        // Connectivity check (Issue #8)
        if (!navigator.onLine) {
          throw new Error('no_wifi');
        }
        return config;
      });

      this.instance.interceptors.response.use(
        (response) => {
          // Session expiry detection (Issue #4)
          // Router returns a login page HTML even for 200 OK when session expires
          if (
            typeof response.data === 'string' &&
            response.data.includes('login') &&
            !response.config.url?.includes('login.cgi')
          ) {
            this.sessionExpiredStream.next();
            throw new Error('session_expired');
          }
          return response;
        },
        (error) => {
          return Promise.reject(error);
        }
      );
    }
    return this.instance;
  }
}
