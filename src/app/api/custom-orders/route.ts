import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { customerName, email, phone, productType, description, preferredMaterial, preferredColor, budgetMin, budgetMax, deadline } = body;

    if (!customerName || !email || !productType || !description) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const customOrder = await prisma.customOrder.create({
      data: {
        customerName,
        email,
        phone: phone || null,
        productType,
        description,
        preferredMaterial: preferredMaterial || null,
        preferredColor: preferredColor || null,
        budgetMin: budgetMin ? parseFloat(budgetMin) : null,
        budgetMax: budgetMax ? parseFloat(budgetMax) : null,
        deadline: deadline ? new Date(deadline) : null,
        status: "PENDING",
      },
    });

    return NextResponse.json({ customOrder }, { status: 201 });
  } catch (error) {
    console.error("Custom order error:", error);
    return NextResponse.json({ error: "Failed to submit custom order" }, { status: 500 });
  }
}
