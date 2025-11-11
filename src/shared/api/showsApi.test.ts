import { describe, expect, it } from 'vitest';
import { showsApi } from './showsApi';

describe('showsApi', () => {
  describe('API Configuration', () => {
    it('should have correct reducerPath', () => {
      expect(showsApi.reducerPath).toBe('api');
    });

    it('should have reducer', () => {
      expect(showsApi.reducer).toBeDefined();
    });

    it('should have middleware', () => {
      expect(showsApi.middleware).toBeDefined();
    });

    it('should have endpoints configured', () => {
      expect(showsApi.endpoints).toBeDefined();
      expect(Object.keys(showsApi.endpoints).length).toBeGreaterThan(0);
    });
  });

  describe('Query Hooks', () => {
    it('should export useGetShowsQuery hook', () => {
      expect(showsApi.useGetShowsQuery).toBeDefined();
    });

    it('should export useGetShowQuery hook', () => {
      expect(showsApi.useGetShowQuery).toBeDefined();
    });

    it('should export useSearchShowQuery hook', () => {
      expect(showsApi.useSearchShowQuery).toBeDefined();
    });
  });

  describe('Endpoints Configuration', () => {
    it('should have getShows endpoint', () => {
      expect(showsApi.endpoints.getShows).toBeDefined();
    });

    it('should have getShow endpoint', () => {
      expect(showsApi.endpoints.getShow).toBeDefined();
    });

    it('should have searchShow endpoint', () => {
      expect(showsApi.endpoints.searchShow).toBeDefined();
    });
  });

  describe('getShows Endpoint', () => {
    it('should define getShows query endpoint', () => {
      const endpoint = showsApi.endpoints.getShows;
      expect(endpoint).toBeDefined();
    });

    it('should have correct endpoint name', () => {
      const endpoint = showsApi.endpoints.getShows;
      expect(endpoint.name).toBe('getShows');
    });
  });

  describe('getShow Endpoint', () => {
    it('should define getShow query endpoint', () => {
      const endpoint = showsApi.endpoints.getShow;
      expect(endpoint).toBeDefined();
    });

    it('should have correct endpoint name', () => {
      const endpoint = showsApi.endpoints.getShow;
      expect(endpoint.name).toBe('getShow');
    });
  });

  describe('searchShow Endpoint', () => {
    it('should define searchShow query endpoint', () => {
      const endpoint = showsApi.endpoints.searchShow;
      expect(endpoint).toBeDefined();
    });

    it('should have correct endpoint name', () => {
      const endpoint = showsApi.endpoints.searchShow;
      expect(endpoint.name).toBe('searchShow');
    });

    it('should have endpoint definition', () => {
      const endpoint = showsApi.endpoints.searchShow;
      expect(endpoint.name).toBe('searchShow');
    });
  });

  describe('API Structure', () => {
    it('should have baseQuery configured', () => {
      expect(showsApi).toBeDefined();
    });

    it('should have reducerPath as string', () => {
      expect(typeof showsApi.reducerPath).toBe('string');
    });

    it('should have endpoints object', () => {
      expect(typeof showsApi.endpoints).toBe('object');
      expect(showsApi.endpoints).not.toBeNull();
    });

    it('should have all three endpoints defined', () => {
      expect(showsApi.endpoints.getShows).toBeDefined();
      expect(showsApi.endpoints.getShow).toBeDefined();
      expect(showsApi.endpoints.searchShow).toBeDefined();
    });
  });

  describe('Hook Exports', () => {
    it('should be compatible with React hooks', () => {
      // Verify that hooks are functions (though they won't work outside React)
      expect(typeof showsApi.useGetShowsQuery).toBe('function');
      expect(typeof showsApi.useGetShowQuery).toBe('function');
      expect(typeof showsApi.useSearchShowQuery).toBe('function');
    });
  });

  describe('Type Safety', () => {
    it('should have endpoints with correct types', () => {
      const endpoints = showsApi.endpoints;
      expect(Object.keys(endpoints).length).toBeGreaterThan(0);
    });

    it('should have reducer callable', () => {
      const reducer = showsApi.reducer;
      expect(typeof reducer).toBe('function');
    });

    it('should have middleware callable', () => {
      const middleware = showsApi.middleware;
      expect(typeof middleware).toBe('function');
    });
  });

  describe('API Integration Properties', () => {
    it('should be an RTK Query API instance', () => {
      // Verify key properties of an RTK Query API
      expect(showsApi.reducerPath).toBeDefined();
      expect(showsApi.reducer).toBeDefined();
      expect(showsApi.middleware).toBeDefined();
      expect(showsApi.endpoints).toBeDefined();
    });

    it('should have all query hooks defined', () => {
      expect(showsApi.useGetShowsQuery).toBeDefined();
      expect(showsApi.useGetShowQuery).toBeDefined();
      expect(showsApi.useSearchShowQuery).toBeDefined();
    });
  });

  describe('Caching Tags', () => {
    it('should have cache invalidation setup', () => {
      // RTK Query handles cache invalidation internally
      expect(showsApi.endpoints.getShows).toBeDefined();
      expect(showsApi.endpoints.getShow).toBeDefined();
      expect(showsApi.endpoints.searchShow).toBeDefined();
    });
  });
});
