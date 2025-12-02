import {createSlice} from "@reduxjs/toolkit";
import {current} from "@reduxjs/toolkit";
import noteService from "../services/notes";

const noteSlice = createSlice({
  name: "notes",
  initialState: [],
  reducers: {
    createNote(state, action) {
      state.push(action.payload);
    },
    toggleImportanceOf(state, action) {
      const updatedNote = action.payload;
      console.log(current(state));
      return state.map(note =>
        note.id !== updatedNote.id ? note : updatedNote
      );
    },
    setNotes(state, action) {
      return action.payload;
    },
  },
});

export const {createNote, toggleImportanceOf, setNotes} = noteSlice.actions;

export const initializeNote = () => {
  return async dispatch => {
    const notes = await noteService.getAll();
    dispatch(setNotes(notes));
  };
};

export const appendNote = content => {
  return async dispatch => {
    const newNote = await noteService.createNew(content);
    dispatch(createNote(newNote));
  };
};

export const toggleImportanceNote = note => {
  return async dispatch => {
    const noteToChange = {...note, important: !note.important};

    const updatedNote = await noteService.updateNote(noteToChange);
    dispatch(toggleImportanceOf(updatedNote));
  };
};

export default noteSlice.reducer;
