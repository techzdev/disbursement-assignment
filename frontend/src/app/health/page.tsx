'use client';

import { useState } from 'react';
import { healthService } from '@/lib/health';

export default function HealthCheck() {
  const [health, setHealth] = useState<any>(null);
  const [readiness, setReadiness] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const checkHealth = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await healthService.getHealth();
      setHealth(data);
    } catch (err) {
      setError('Failed to fetch health status');
    } finally {
      setLoading(false);
    }
  };

  const checkReadiness = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await healthService.getReadiness();
      setReadiness(data);
    } catch (err) {
      setError('Failed to fetch readiness status');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">System Health Check</h1>

        <div className="grid grid-cols-2 gap-4 mb-8">
          <button
            onClick={checkHealth}
            disabled={loading}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400"
          >
            Check Health
          </button>
          <button
            onClick={checkReadiness}
            disabled={loading}
            className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-400"
          >
            Check Readiness
          </button>
        </div>

        {error && (
          <div className="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded">
            {error}
          </div>
        )}

        {health && (
          <div className="mb-8 p-6 bg-white rounded-lg shadow">
            <h2 className="text-2xl font-semibold mb-4">Health Status</h2>
            <pre className="bg-gray-100 p-4 rounded overflow-auto">
              {JSON.stringify(health, null, 2)}
            </pre>
          </div>
        )}

        {readiness && (
          <div className="mb-8 p-6 bg-white rounded-lg shadow">
            <h2 className="text-2xl font-semibold mb-4">Readiness Status</h2>
            <pre className="bg-gray-100 p-4 rounded overflow-auto">
              {JSON.stringify(readiness, null, 2)}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}
