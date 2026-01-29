/**
 * HTTP client for Coda API v1
 */

const CODA_API_BASE = 'https://coda.io/apis/v1';

export interface CodaResponse<T = any> {
  data?: T;
  error?: {
    statusCode: number;
    statusMessage: string;
    message: string;
  };
  headers?: Record<string, string>;
  requestId?: string;
}

export class CodaClient {
  private apiKey: string;

  constructor(apiKey: string) {
    if (!apiKey) {
      throw new Error('CODA_API_KEY is required');
    }
    this.apiKey = apiKey;
  }

  private async request<T = any>(
    method: string,
    endpoint: string,
    body?: any,
    queryParams?: Record<string, any>
  ): Promise<CodaResponse<T>> {
    const url = new URL(`${CODA_API_BASE}${endpoint}`);

    // Add query parameters
    if (queryParams) {
      Object.entries(queryParams).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          url.searchParams.append(key, String(value));
        }
      });
    }

    const headers: Record<string, string> = {
      'Authorization': `Bearer ${this.apiKey}`,
      'Content-Type': 'application/json',
    };

    const options: RequestInit = {
      method,
      headers,
    };

    if (body) {
      options.body = JSON.stringify(body);
    }

    try {
      const response = await fetch(url.toString(), options);
      const responseHeaders: Record<string, string> = {};
      response.headers.forEach((value, key) => {
        responseHeaders[key] = value;
      });

      // Handle 202 Accepted (async mutations)
      if (response.status === 202) {
        const data = await response.json();
        return {
          data: data as T,
          headers: responseHeaders,
          requestId: data.requestId,
        };
      }

      // Handle 204 No Content
      if (response.status === 204) {
        return {
          data: undefined as T,
          headers: responseHeaders,
        };
      }

      const data = await response.json();

      if (!response.ok) {
        return {
          error: {
            statusCode: response.status,
            statusMessage: response.statusText,
            message: data.message || data.error || 'Unknown error',
          },
          headers: responseHeaders,
        };
      }

      return {
        data: data as T,
        headers: responseHeaders,
      };
    } catch (error) {
      return {
        error: {
          statusCode: 500,
          statusMessage: 'Internal Error',
          message: error instanceof Error ? error.message : 'Unknown error',
        },
      };
    }
  }

  async get<T = any>(endpoint: string, queryParams?: Record<string, any>): Promise<CodaResponse<T>> {
    return this.request<T>('GET', endpoint, undefined, queryParams);
  }

  async post<T = any>(endpoint: string, body?: any, queryParams?: Record<string, any>): Promise<CodaResponse<T>> {
    return this.request<T>('POST', endpoint, body, queryParams);
  }

  async put<T = any>(endpoint: string, body?: any, queryParams?: Record<string, any>): Promise<CodaResponse<T>> {
    return this.request<T>('PUT', endpoint, body, queryParams);
  }

  async patch<T = any>(endpoint: string, body?: any, queryParams?: Record<string, any>): Promise<CodaResponse<T>> {
    return this.request<T>('PATCH', endpoint, body, queryParams);
  }

  async delete<T = any>(endpoint: string, queryParams?: Record<string, any>): Promise<CodaResponse<T>> {
    return this.request<T>('DELETE', endpoint, undefined, queryParams);
  }
}
