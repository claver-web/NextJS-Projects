import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongoose";
import todo from "@/models/todo";


export async function PATCH(req, {params}){
  try {

    await connectDB();

    const id = params.id;          // ✅ This will work
    const body = await req.json(); // JSON body only (not nextUrl)

    console.log("body:", body, "id:", id);

    await todo.updateOne({title: body.title, content: body.content, deadlineAt: body.deadlineAt});

    return NextResponse.json({"Edit" : "Success"}, { status: 200 });

  } catch (error) {

    console.error("ERROR in GET /api/todos:", error);
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );

  }
}

export async function DELETE(req, { params }) {
  try {
    await connectDB();

    const {id} = await params
    console.log("Deleting todo:", id);

    await todo.findByIdAndDelete(id)

    return NextResponse.json(
      { deleted: true },
      { status: 200 }
    );

  } catch (error) {
    console.error("DELETE ERROR:", error);
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}
