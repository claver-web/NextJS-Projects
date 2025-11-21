export const revalidate = 60; 

export default async function GetContent(){

    const todos = await fetch("http://localhost:3000/api/todos").then(res => res.json());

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