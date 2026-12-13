import { NextResponse } from "next/server";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(100),
  email: z.string().email("Please enter a valid email address"),
  message: z.string().min(10, "Message must be at least 10 characters").max(2000),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const validatedData = contactSchema.parse(body);

    // TODO: Connect production email dispatcher (e.g., Resend, Nodemailer, SendGrid, or AWS SES)
    // Example:
    // await resend.emails.send({
    //   from: 'portfolio@yourdomain.com',
    //   to: 'patilapurva1209@gmail.com',
    //   subject: `New portfolio inquiry from ${validatedData.name}`,
    //   text: `From: ${validatedData.name} (${validatedData.email})\n\nMessage:\n${validatedData.message}`,
    // });

    console.log("Contact form submission received:", {
      name: validatedData.name,
      email: validatedData.email,
      messageLength: validatedData.message.length,
      timestamp: new Date().toISOString(),
    });

    return NextResponse.json(
      {
        success: true,
        message: "Message received successfully. Apurva will get back to you soon!",
      },
      { status: 200 }
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        {
          success: false,
          errors: error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    console.error("Contact API error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "An internal server error occurred while sending your message.",
      },
      { status: 500 }
    );
  }
}
