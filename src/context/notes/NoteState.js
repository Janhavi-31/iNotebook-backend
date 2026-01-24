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

    return (
        <NoteContext.Provider value={{notes, setNotes}}>
            {props.children}
        </NoteContext.Provider>
    )
}

export default NoteState;