import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { image } = await request.json();
    
    if (!image) {
      return NextResponse.json({ error: 'No image provided' }, { status: 400 });
    }

    // Get Cloudinary credentials from environment
    const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
    const apiKey = process.env.CLOUDINARY_API_KEY;
    const apiSecret = process.env.CLOUDINARY_API_SECRET;

    // If no Cloudinary config, return base64 as is
    if (!cloudName || !apiKey || !apiSecret) {
      console.log('Cloudinary not configured, using base64');
      return NextResponse.json({ url: image });
    }

    // Upload to Cloudinary
    const timestamp = Math.round(new Date().getTime() / 1000);
    const signature = await generateSignature(timestamp, apiSecret);
    
    const formData = new FormData();
    formData.append('file', image);
    formData.append('api_key', apiKey);
    formData.append('timestamp', timestamp.toString());
    formData.append('signature', signature);
    formData.append('folder', 'mystore');

    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
      {
        method: 'POST',
        body: formData,
      }
    );

    const data = await response.json();
    
    if (data.secure_url) {
      return NextResponse.json({ url: data.secure_url });
    }
    
    return NextResponse.json({ error: 'Upload failed' }, { status: 500 });
  } catch (error) {
    console.error('Upload error:', error);
    return NextResponse.json({ error: 'Upload failed' }, { status: 500 });
  }
}

async function generateSignature(timestamp: number, apiSecret: string) {
  const crypto = await import('crypto');
  const signature = `timestamp=${timestamp}${apiSecret}`;
  return crypto.createHash('sha1').update(signature).digest('hex');
}