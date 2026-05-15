import { NextRequest } from 'next/server';
import { verifyAccessToken } from './jwt';

export function getUserFromRequest(request: NextRequest) {
  // First, try to get token from Authorization header
  const authHeader = request.headers.get('authorization');

  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.substring(7);
    const payload = verifyAccessToken(token);
    return payload;
  }

  // Fallback to cookie
  const cookieToken = request.cookies.get('access_token')?.value;
  
  if (cookieToken) {
    const payload = verifyAccessToken(cookieToken);
    return payload;
  }

  return null;
}
