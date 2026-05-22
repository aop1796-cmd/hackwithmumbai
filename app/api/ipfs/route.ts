import { NextResponse } from 'next/server';
import axios from 'axios';

export async function POST(request: Request) {
  try {
    const data = await request.json();

    const pinataJwt = process.env.NEXT_PUBLIC_PINATA_JWT || process.env.PINATA_JWT;

    if (!pinataJwt || pinataJwt === 'your_pinata_jwt_here') {
      // Simulate Pinata IPFS Upload for Hackathon Sandbox
      const mockHash = 'QmSimulated' + Array.from({ length: 35 }, () => 
        '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'[Math.floor(Math.random() * 62)]
      ).join('');
      
      return NextResponse.json({
        IpfsHash: mockHash,
        PinSize: 1024,
        Timestamp: new Date().toISOString(),
      }, { status: 200 });
    }

    const response = await axios.post(
      'https://api.pinata.cloud/pinning/pinJSONToIPFS',
      {
        pinataContent: data,
        pinataMetadata: {
          name: `CampusPass Badge — ${data.name || 'Achievement'}`,
        },
      },
      {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${pinataJwt}`,
        },
      }
    );

    return NextResponse.json(response.data, { status: 200 });
  } catch (error: any) {
    console.error('Pinata Pinning Error:', error.response?.data || error.message);
    return NextResponse.json(
      { error: error.message || 'Failed to pin metadata to IPFS' },
      { status: 500 }
    );
  }
}
