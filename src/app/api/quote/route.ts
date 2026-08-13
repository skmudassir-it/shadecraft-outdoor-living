import { NextResponse } from "next/server";
import { quoteSchema } from "@/lib/quote-schema";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, errors: ["Request body must be valid JSON."] },
      { status: 400 }
    );
  }

  const parsed = quoteSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        success: false,
        errors: parsed.error.issues.map((i) => i.message),
      },
      { status: 400 }
    );
  }

  const { name, email, phone, service, message } = parsed.data;

  // In production this payload would be persisted / emailed to the sales team.
  console.log(
    `[quote] ${name} <${email}> phone=${phone ?? "n/a"} service=${service} message=${message.slice(0, 80)}`
  );

  return NextResponse.json(
    {
      success: true,
      message:
        "Quote request received — one of our designers will be in touch within one business day.",
      data: { name, email, service },
    },
    { status: 200 }
  );
}
