import { useState } from "react"

import Card from "./components/notecard2"

export default function Note(){
    let [title,settitle]=useState("")
    let [content,setContent]=useState("")

    let [notes,setnotes]=useState([])
    let [color,setcolor]=useState("white")
    let [edited_id,setedit_id]=useState(null)

    function createnote(){
        if (title==""||content=="") {
            alert("Title & Content are empty ")
            return
        }
        if (edited_id !==null) {
            setnotes((prevnotes)=>
                prevnotes.map((note)=>note.id==edited_id ?
            {...note,title,content,color}:note))
            setedit_id(null)
            return
        }
        setnotes((prevnotes)=>[...prevnotes,
            {
            id:prevnotes.length + 1,
            title: title,
            content: content,
            date:new Date().toISOString().split("T")[0],
            color:color
            },
        ])
        settitle("")
        setContent("")
    }

    function deletenote(id) {
        setnotes((prevnotes)=>prevnotes.filter((note)=>note.id!==id))
        settitle("")
        setContent("")
    }

    function editnote(id) {
        let editingnote=notes.find((note)=>note.id==id)

        settitle(editingnote.title)
        setContent(editingnote.content)
        setcolor(editingnote.color)
        setedit_id(id)
    }

return <> 
    <h2 className="bg-purple-200 p-2 rounded-2xl text-center text-4xl p-4 text-orange-900 font-bold font-serif border-b-2 border-t-2 m-2">Notes</h2>
    <div className="bg-purple-200 rounded-xl  m-2 text-orange-900 pb-2 border-b-2 border-t-2">
    <div>
        <input type="text" placeholder="Enter title" value={title} onChange={(e)=>settitle(e.target.value)}
            className="border-2 rounded-xl h-8 mt-5 ml-5 mb-3"/> <br />

        <textarea placeholder="Enter content" value={content} onChange={(e)=>setContent(e.target.value)}
         rows="4" className="border-2 rounded-xl w-2/4 ml-5"> </textarea> <br />
        <div className=" m-5 text-center">
            <select value={color} onChange={(e)=>setcolor(e.target.value)} className="border-2 mr-6 w-40 h-9 rounded-2xl">
                <option value="lightblue" >Blue</option>
                <option value="lightgreen">Green</option>
                <option value="lightpink">Pink</option>
                <option value="lightyellow">Yellow</option>
                <option value="lavender">Purple</option>
                <option value="lavender">Purple</option>
            </select>
            <button onClick={createnote} className="border-2 ml-6 w-40 h-9 rounded-2xl">{edited_id!==null ? "Save Changes":"Create"}</button>
        </div>
    </div>
    <section>
    {notes.map((note)=>(
        <Card  key={note.id} id={note.id} title={note.title} content={note.content}date={note.date}
        color={note.color} del={deletenote}edit={editnote} />
    ))}
    </section>
    </div>
</>
}