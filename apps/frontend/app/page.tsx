'use client'

import { useUser } from '@auth0/nextjs-auth0/client'
import Link from 'next/link'
import { useState, useEffect } from 'react'

interface ApiResponse {
  message: string;
  user?: {
    id: string;
    email: string;
    name: string;
  };
}

export default function Home() {
  const { user, error, isLoading } = useUser()
  const [apiResponse, setApiResponse] = useState<ApiResponse | null>(null)
  const [apiLoading, setApiLoading] = useState(false)

  const callProtectedAPI = async () => {
    if (!user) return

    setApiLoading(true)
    try {
      const response = await fetch('/api/auth/token')
      const { accessToken } = await response.json()

      const apiCall = await fetch('http://localhost:3000/api/protected', {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      })

      const data = await apiCall.json()
      setApiResponse(data)
    } catch (error) {
      console.error('API call failed:', error)
      setApiResponse({ message: 'API call failed' })
    } finally {
      setApiLoading(false)
    }
  }

  const callPublicAPI = async () => {
    setApiLoading(true)
    try {
      const response = await fetch('http://localhost:3000/api/public')
      const data = await response.json()
      setApiResponse(data)
    } catch (error) {
      console.error('API call failed:', error)
      setApiResponse({ message: 'API call failed' })
    } finally {
      setApiLoading(false)
    }
  }

  if (isLoading) return <div className="flex justify-center items-center min-h-screen">Loading...</div>
  if (error) return <div className="flex justify-center items-center min-h-screen text-red-500">Error: {error.message}</div>

  return (
    <main className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-center">Auth0 + Next.js + NestJS Example</h1>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-6">
          {user ? (
            <div>
              <h2 className="text-2xl font-semibold mb-4 text-green-600">Welcome, {user.name}!</h2>
              <div className="mb-4">
                <img
                  src={user.picture || ''}
                  alt="Profile"
                  className="w-16 h-16 rounded-full mb-4"
                />
                <p className="text-gray-600"><strong>Email:</strong> {user.email}</p>
                <p className="text-gray-600"><strong>User ID:</strong> {user.sub}</p>
              </div>
              <Link
                href="/api/auth/logout"
                className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition-colors"
              >
                Logout
              </Link>
            </div>
          ) : (
            <div className="text-center">
              <h2 className="text-2xl font-semibold mb-4">Please log in</h2>
              <Link
                href="/api/auth/login"
                className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600 transition-colors"
              >
                Login with Auth0
              </Link>
            </div>
          )}
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
          <h3 className="text-xl font-semibold mb-4">API Testing</h3>

          <div className="space-y-4">
            <button
              onClick={callPublicAPI}
              disabled={apiLoading}
              className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 disabled:opacity-50 transition-colors mr-4"
            >
              {apiLoading ? 'Loading...' : 'Call Public API'}
            </button>

            <button
              onClick={callProtectedAPI}
              disabled={apiLoading || !user}
              className="bg-purple-500 text-white px-4 py-2 rounded hover:bg-purple-600 disabled:opacity-50 transition-colors"
            >
              {apiLoading ? 'Loading...' : 'Call Protected API'}
            </button>
          </div>

          {apiResponse && (
            <div className="mt-4 p-4 bg-gray-100 dark:bg-gray-700 rounded">
              <h4 className="font-semibold mb-2">API Response:</h4>
              <pre className="text-sm overflow-x-auto">
                {JSON.stringify(apiResponse, null, 2)}
              </pre>
            </div>
          )}
        </div>
      </div>
    </main>
  )
}