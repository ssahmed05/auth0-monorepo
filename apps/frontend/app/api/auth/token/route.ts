import { getAccessToken } from '@auth0/nextjs-auth0'

export async function GET() {
  try {
    const { accessToken } = await getAccessToken({
      scopes: ['openid', 'profile', 'email']
    })

    return Response.json({ accessToken })
  } catch (error) {
    console.error('Error getting access token:', error)
    return Response.json({ error: 'Unable to get access token' }, { status: 401 })
  }
}