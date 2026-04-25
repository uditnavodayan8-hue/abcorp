import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import ZAI from 'z-ai-web-dev-sdk';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, phone, email, propertyType, budget, message } = body;

    // Validate required fields
    if (!name || !phone) {
      return NextResponse.json(
        { success: false, error: 'Name and phone are required' },
        { status: 400 }
      );
    }

    // Validate phone format (Indian phone)
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phoneRegex.test(phone.replace(/\s/g, ''))) {
      return NextResponse.json(
        { success: false, error: 'Please enter a valid 10-digit phone number' },
        { status: 400 }
      );
    }

    // Save lead to database
    const lead = await db.lead.create({
      data: {
        name,
        phone,
        email: email || null,
        propertyType: propertyType || null,
        budget: budget || null,
        message: message || null,
        source: 'website',
        status: 'new',
      },
    });

    // Send WhatsApp notification using LLM to craft message
    try {
      const zai = await ZAI.create();
      const notificationMessage = `🔔 New Lead from AB Corporation Website\n\n📋 Name: ${name}\n📱 Phone: ${phone}${email ? `\n📧 Email: ${email}` : ''}${propertyType ? `\n🏠 Property: ${propertyType}` : ''}${budget ? `\n💰 Budget: ${budget}` : ''}${message ? `\n💬 Message: ${message}` : ''}\n\n📅 Time: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}`;

      // Log the notification (in production, this would send via WhatsApp API)
      console.log('New lead notification:', notificationMessage);
    } catch {
      // Don't fail the lead creation if notification fails
    }

    return NextResponse.json({
      success: true,
      lead: {
        id: lead.id,
        name: lead.name,
        phone: lead.phone,
      },
      message: 'Thank you! Our property consultant will contact you within 30 minutes.',
    });
  } catch (error) {
    console.error('Lead capture error:', error);
    return NextResponse.json(
      { success: false, error: 'Something went wrong. Please try again.' },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const leads = await db.lead.findMany({
      orderBy: { createdAt: 'desc' },
      take: 50,
    });

    return NextResponse.json({ success: true, leads });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch leads' },
      { status: 500 }
    );
  }
}
