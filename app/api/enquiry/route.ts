import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import nodemailer from 'nodemailer';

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

    // =========================
    // SAVE TO DATABASE
    // =========================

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

    // =========================
    // MAIL TRANSPORTER
    // =========================

    const transporter = nodemailer.createTransport({
      service: 'gmail',

      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // =========================
    // SEND MAIL TO ADMIN
    // =========================

    await transporter.sendMail({
      from: process.env.EMAIL_USER,

      to: process.env.ADMIN_EMAIL,

      subject: `New Enquiry - ${subject}`,

      html: `
        <div style="font-family: Arial; padding:20px;">
          <h2>New Enquiry Received</h2>

          <p><strong>Name:</strong> ${fullName}</p>

          <p><strong>Company:</strong> ${companyName}</p>

          <p><strong>Email:</strong> ${email}</p>

          <p><strong>Phone:</strong> ${phoneNumber}</p>

          <p><strong>Subject:</strong> ${subject}</p>

          <p><strong>Product:</strong> ${productCategory}</p>

          <p><strong>Message:</strong></p>

          <p>${message}</p>
        </div>
      `,
    });

    // =========================
    // SEND CONFIRMATION TO USER
    // =========================

    await transporter.sendMail({
      from: process.env.EMAIL_USER,

      to: email,

      subject: 'Your enquiry has been received',

      html: `
        <div style="font-family: Arial; padding:20px;">
          <h2>Hello ${fullName},</h2>

          <p>
            Thank you for contacting us.
          </p>

          <p>
            We have received your enquiry successfully.
          </p>

          <p>
            Our team will contact you shortly.
          </p>

          <br/>

          <div style="background:#f5f5f5;padding:15px;border-radius:8px;">
            <p><strong>Subject:</strong> ${subject}</p>

            <p><strong>Message:</strong> ${message}</p>
          </div>

          <br/>

          <p>
            Regards,
            <br/>
            SUBRA Scientific Team
          </p>
        </div>
      `,
    });

    // =========================
    // RESPONSE
    // =========================

    return NextResponse.json({
      success: true,
      message: 'Enquiry submitted successfully',
      enquiry,
    });
  } catch (error) {
    console.log(error);

    return NextResponse.json(
      {
        success: false,
        message: 'Something went wrong',
      },
      {
        status: 500,
      }
    );
  }
}
