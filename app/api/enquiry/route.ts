import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth';
import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

function mapPublicEnquiry(enquiry: {
  id: number;
  subject: string;
  createdAt: Date;
}) {
  return {
    id: `ENQ-${String(enquiry.id).padStart(5, '0')}`,
    title: enquiry.subject || 'Enquiry',
    date: new Date(enquiry.createdAt).toLocaleDateString('en-IN'),
    status: 'Completed',
    icon: '📩',
  };
}

function mapAdminEnquiry(enquiry: {
  id: number;
  fullName: string;
  companyName: string;
  email: string;
  phoneNumber: string;
  subject: string;
  productCategory: string | null;
  message: string;
  createdAt: Date;
}) {
  return {
    id: `ENQ-${String(enquiry.id).padStart(5, '0')}`,
    title: enquiry.subject || 'Enquiry',
    date: new Date(enquiry.createdAt).toLocaleDateString('en-IN'),
    status: 'Completed',
    fullName: enquiry.fullName,
    companyName: enquiry.companyName,
    email: enquiry.email,
    phoneNumber: enquiry.phoneNumber,
    productCategory: enquiry.productCategory,
    message: enquiry.message,
    createdAt: enquiry.createdAt.toISOString(),
  };
}

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const limitParam = searchParams.get('limit');

    if (limitParam) {
      const enquiries = await prisma.enquiry.findMany({
        orderBy: { createdAt: 'desc' },
        take: Number.parseInt(limitParam, 10) || 4,
        select: {
          id: true,
          subject: true,
          createdAt: true,
        },
      });

      return NextResponse.json(enquiries.map(mapPublicEnquiry));
    }

    const auth = await requireAdmin(req);
    if (auth instanceof NextResponse) return auth;

    const enquiries = await prisma.enquiry.findMany({
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json(enquiries.map(mapAdminEnquiry));
  } catch (error) {
    console.error('Failed to fetch enquiries:', error);

    return NextResponse.json(
      { success: false, message: 'Failed to fetch enquiries' },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const {
      fullName,
      companyName,
      email,
      phoneNumber,
      subject,
      productCategory,
      message,
    } = body;

    const enquiry = await prisma.enquiry.create({
      data: {
        fullName,
        companyName,
        email,
        phoneNumber,
        subject,
        productCategory,
        message,
      },
    });

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.ADMIN_EMAIL,
      subject: `New Enquiry - ${subject}`,
      html: `
<div style="background:#f4f7fb;padding:40px 20px;font-family:Arial,sans-serif;">
  <div style="max-width:650px;margin:auto;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e5e7eb;">

    <div style="background:linear-gradient(135deg,#0f172a,#1e3a8a);padding:30px;text-align:center;">
      <h1 style="color:#ffffff;margin:0;font-size:28px;">
        New Enquiry Received
      </h1>

      <p style="color:#cbd5e1;margin-top:10px;font-size:14px;">
        Patient Scientific Catalogue
      </p>
    </div>

    <div style="padding:30px;">

      <p><b>Name:</b> ${fullName}</p>
      <p><b>Company:</b> ${companyName}</p>
      <p><b>Email:</b> ${email}</p>
      <p><b>Phone:</b> ${phoneNumber}</p>
      <p><b>Subject:</b> ${subject}</p>
      <p><b>Product:</b> ${productCategory}</p>

      <div style="margin-top:20px;padding:20px;background:#f8fafc;border-radius:12px;">
        <h3>Message</h3>

        <p>${message}</p>
      </div>
    </div>

  </div>
</div>
`,
    });

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'Your enquiry has been received',
      html: `
<div style="background:#f4f7fb;padding:40px 20px;font-family:Arial,sans-serif;">
  <div style="max-width:650px;margin:auto;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e5e7eb;">

    <div style="background:linear-gradient(135deg,#2563eb,#1d4ed8);padding:35px;text-align:center;">
      <h1 style="color:#ffffff;margin:0;font-size:30px;">
        Thank You
      </h1>

      <p style="color:#dbeafe;margin-top:10px;font-size:15px;">
        Your enquiry has been received successfully
      </p>
    </div>

    <div style="padding:35px;">

      <p>Hello <b>${fullName}</b>,</p>

      <p>
        Thank you for contacting
        <b>Patient Scientific Catalogue</b>.
      </p>

      <p>
        We received your enquiry regarding
        <b>${subject}</b>.
      </p>

      <div style="margin:30px 0;padding:20px;border-radius:14px;background:#eff6ff;border:1px solid #bfdbfe;">
        <p style="margin:0;color:#1e3a8a;font-weight:bold;">
          Our team will contact you shortly.
        </p>
      </div>

      <p>Regards,</p>

      <p style="color:#2563eb;font-weight:bold;">
        Patient Scientific Team
      </p>
    </div>

  </div>
</div>
`,
    });

    return NextResponse.json({
      success: true,
      message: 'Enquiry submitted successfully',
      data: enquiry,
    });
  } catch (error) {
    console.log(error);

    return NextResponse.json(
      {
        success: false,
        message: 'Internal server error',
      },
      {
        status: 500,
      }
    );
  }
}
