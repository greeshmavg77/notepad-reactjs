import 'bootstrap/dist/css/bootstrap.min.css';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import SendIcon from '@mui/icons-material/Send';
import { useEffect, useState } from "react";
import DeleteIcon from '@mui/icons-material/Delete';
import IconButton from '@mui/material/IconButton';
import EditIcon from '@mui/icons-material/Edit';
import './Note.css'
function Note() {
    const [note, setNote] = useState([]);
    const [message, setMessage] = useState('');
    const [isEditing, setIsEditing] = useState(false);
    const [editId, setEditId] = useState(null);

    useEffect(() => {
        const storedNotes = localStorage.getItem('notes');
        if (storedNotes) {
            setNote(JSON.parse(storedNotes));
        }
    }, []);

    const handleNote = () => {
        if (message.trim() !== '') {
            if (isEditing) {
                const updatedNotes = note.map((n) =>
                    n.id === editId ? { ...n, text: message } : n
                );
                setNote(updatedNotes);
                localStorage.setItem('notes', JSON.stringify(updatedNotes));
                setIsEditing(false);
                setEditId(null);
            } else {
                const newNote = { id: Date.now(), text: message };
                const updatedNotes = [...note, newNote];
                setNote(updatedNotes);
                localStorage.setItem('notes', JSON.stringify(updatedNotes));
            }
            setMessage('');
        }
    };
    const deleteElement = (indexToDelete) => {
        const updateNotes = (note.filter((_, index) => index !== indexToDelete))
        setNote(updateNotes)
    }

    const editElement = (id) => {
        const updateEdit = note.find((n) => n.id === id);
        setMessage(updateEdit.text);
        setIsEditing(true);
        setEditId(id);
    };
    return (
        <>
            <div className='container-fluid main'>

                <div className='col-md-6 sidebar' style={{ marginTop: '1rem' }}>
                    <ul className='list-main'>
                        {note.map((n, index) => (
                            <>
                                <div style={{ display: 'flex', flexDirection: 'row' }}>
                                    <li key={index} className='list'>{n.text}</li>
                                    <IconButton aria-label="delete" onClick={() => deleteElement(index)} className='icon-btn'>
                                        <DeleteIcon />
                                    </IconButton>
                                    <IconButton onClick={() => editElement(n.id)}>
                                        <EditIcon />
                                    </IconButton>
                                </div>

                            </>
                        ))}
                    </ul>
                </div>
                <div className="col-md-6 textbox">
                    <Box sx={{ width: 500, maxWidth: '100%' }}>
                        <TextField fullWidth label="Type anything..." id="fullWidth" value={message} multiline
                            rows={20} style={{ marginTop: '2rem' }}
                            onChange={(e) => setMessage(e.target.value)} />
                    </Box>
                    <div>
                        <Button onClick={handleNote} variant="contained" endIcon={<SendIcon />} type='submit'
                            style={{ backgroundColor: 'rgb(24 24 26 / 83%)' }} >
                            Send
                        </Button>
                    </div>

                </div>
            </div>
        </>
    )
}
export default Note;