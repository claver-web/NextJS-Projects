import { connectDB } from "@/lib/mongoose";
import todo from "@/models/todo";

export async function GET() {
  console.log("GET /api/todos HIT");

  try {
    await connectDB();
    console.log("DB Connected OK");

    // await todo.create({title: "himself", content: "Hello This is an Sonai!!!", deadLine: Date.now()});
    const data = await todo.find().lean()

    return Response.json(data);
  } catch (err) {

    console.error("ERROR in GET /api/todos:", err);
    return Response.json(
      { error: err.message },
      { status: 500 }
    );

  }
}

export async function POST(req){
  
  try {
    await connectDB();

    const data = await req.json();
    
    await todo.create({title: data.title, content: data.content, deadLine: data.deadlineAt});

    return Response.json({"Sucess" : "Done"});
    
  } catch (error) {

    console.error("ERROR in GET /api/todos:", err);
    return Response.json(
      { error: err.message },
      { status: 500 }
    );
    
  }
}