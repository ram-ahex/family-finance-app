import { NextResponse } from 'next/server';

export async function POST() {
  // In a real app, you might want to blacklist the token
  // For now, just return success - client will clear tokens
  return NextResponse.json({ message: 'Logged out successfully' });
}
