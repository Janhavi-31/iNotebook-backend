import NoteContext from "./noteContext";
import { useState } from "react";

const NoteState = (props)=>{
    const notesInitial = [
        {
            "_id": "92028082",
            "user":"2787999999",
            "title":"My title",
            "description":"Wakeup early",
            "tag":"personal",
            "date":"2025-01-03T14:20:09.668Z",
            "__v":0
        },
        {
            "_id": "9202882",
            "user":"27899999",
            "title":"title",
            "description":"hello",
            "tag":"personal",
            "date":"2025-01-03T14:20:09.668Z",
            "__v":0
        },
        {
            "_id": "9202",
            "user":"2787999999",
            "title":"My title",
            "description":"Wakeup",
            "tag":"personal",
            "date":"2025-01-03T14:20:09.668Z",
            "__v":0
        },
    ]


   const [notes, setNotes] = useState(notesInitial)

   //Add a note
    const addNote = (title, description, tag)=>{
        //TODO: API Call
        console.log("Adding a new note")
        const note = {
            "_id": "92012",
            "user":"27879999299",
            "title": title,
            "description":description,
            "tag":tag,
            "date":"2025-01-03T14:20:09.668Z",
            "__v":0
        };
        setNotes(notes.concat(note));

    }
   //Delete a note
   const deleteNote = ()=>{
        
    }

   //Edit a note
    const editNote = ()=>{
        
    }

    return (
        <NoteContext.Provider value={{notes, addNote, deleteNote, editNote }}>
            {props.children}
        </NoteContext.Provider>
    )
}

export default NoteState;