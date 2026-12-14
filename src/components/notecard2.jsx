export default function Card(props) {
    return<>
        <div style={{backgroundColor:props.color}}className=" p-2 rounded-lg shadow-md m-4 w-3/4 border-2 mx-auto">
        <div className="border rounded-lg p-2 m-2">

        <h2 className="text-2xl">{props.title}</h2>
        <h2 className="break-all">{props.content}</h2>
        <h2 className="text-xs text-right">{props.date}</h2>

        </div>
       <div className="flex justify-around">
        <button onClick={()=>props.edit(props.id)}className="border px-6 rounded-lg ">Edit</button>
        <button onClick={()=>props.del(props.id)} className="border px-6 rounded-lg">Delete</button>
       </div>

        
        </div>
    </>
}