import NoteContext from "./noteContext";
import { useState } from "react";

const NoteState = (props) => {
  const host = "http://localhost:5000";
  const notesInitial = [];

  const [notes, setNotes] = useState(notesInitial);

  //Get all note
  const getNotes = async () => {
          //API Call
      const response = await fetch(`${host}/api/notes/fetchallnotes`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "auth-token": "",
        },

      });
      const json = await response.json()
      console.log(json)
      setNotes(json)
  };


  //Add a note
  const addNote = async (title, description, tag) => {
    //TODO: API Call
          //API Call
      const response = await fetch(`${host}/api/notes/updatenote/${id}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "auth-token": "",
        },
        // Automatically converted to "username=example&password=password"
        body: JSON.stringify({title, description, tag}),
      });
    

    console.log("Adding a new note");
    const note = {
      _id: "92012",
      user: "27879999299",
      title: title,
      description: description,
      tag: tag,
      date: "2025-01-03T14:20:09.668Z",
      __v: 0,
    };
    setNotes(notes.concat(note));
  };
  //Delete a note
  const deleteNote = async (id) => {
    // TODO: API Call
    const response = await fetch(`${host}/api/notes/deletenote/${id}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "auth-token": "",
        },
        // Automatically converted to "username=example&password=password"
        body: JSON.stringify({title, description, tag}),
      });
      const json = response.json();
    console.log("Deleting the note with id" + id);
    const newNotes = notes.filter((note) => {
      return note._id !== id;
    });
    setNotes(newNotes);
  };

  //Edit a note
  const editNote = () => {
    const editNote = async (id, title, description, tag) => {
      //API Call
      const response = await fetch(`${host}/api/notes/updatenote/${id}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "auth-token": "",
        },
        // Automatically converted to "username=example&password=password"
        body: JSON.stringify({title, description, tag}),
      });
      const json = response.json();
      // Logic to edit in client
      for (let index = 0; index < notes.length; index++) {
        const element = notes[index];
        if (element._id === id) {
          element.title = title;
          element.description = description;
          element.tag = tag;
        }
      }
    };
  };

  return (
    <NoteContext.Provider value={{ notes, addNote, deleteNote, editNote, getNotes }}>
      {props.children}
    </NoteContext.Provider>
  );
};

export default NoteState;
