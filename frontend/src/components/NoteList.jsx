import { useEffect, useState } from 'react';
import axios from 'axios'

export default function NoteList() {
    const [notes, setNotes] = useState([]);
    const [content, setContent] = useState('');

    useEffect(() => {
        axios.get('/api/notes').then(res => setNotes(res.data));
    }, []);

    const addNote = async () => {
        await axios.post('/api/notes', { content });
        const res = await axios.get('/api/notes');
        setNotes(res.data);
        setContent('');
    }

    return (
        <div className="container">
            <h2>Notes </h2>
            <textarea value={content} onChange={(e) => setContent(e.target.value)} />

            <button onClick={addNote}> Add Note </button>
            <ul>
                {notes.map(note => <li key={note.id}>{note.content}</li>)}
            </ul>
        </div>
    );
}
