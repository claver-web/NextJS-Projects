import todo from "@/models/todo";

export default async function GetContent(){

    const todos = await todo.find().lean();

    return (
        <>

        <main>
            <h1>Todo List (SSR)</h1>
            <ul>
              {todos.map((todo) => (
                <li key={todo._id}>
                  <b>{todo.title}</b> - {todo.content}
                </li>
              ))}
            </ul>
        </main>
        
        </>
    )
}