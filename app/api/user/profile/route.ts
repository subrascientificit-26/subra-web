import { NextResponse } from 'next/server';

export async function GET() {
  try {
    // Example static user data
    // Replace this with DB query

    const user = {
      name: 'Admin User',
      profile: '',
    };

    return NextResponse.json(user);
  } catch (error) {
    return NextResponse.json(
      {
        error: 'Failed to fetch user',
      },
      {
        status: 500,
      }
    );
  }
}