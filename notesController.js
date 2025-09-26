import Note from "../models/Note.js";

export async function getNote(_, res) {
    try {
        const notes = await Note.find().sort({ createdAt: -1 });
        res.status(200).json(notes);

    } catch (error) {
        console.log('error in getAllNotes controller', error);
        res.status(500).json({ message: "internal server error" })
    }
}

export async function getNoteById(req, res) {
    try {
        const note = await Note.findById(req.params.id);
        if (!note) return res.status(404).json({ message: "note not found" })
        res.json(note);

    } catch (error) {
        console.log('error in get Note by id controller', error);
        res.status(500).json({ message: "internal server error" })
    }
}


export async function createNote(req, res) {
    try {
        const { title, content } = req.body;
        const newNote = await Note({ title, content })

        await newNote.save();
        res.status(201).json({ message: "note created successfully" })
    } catch (error) {
        console.log('error in post Note controller', error);
        res.status(500).json({ message: "internal server error" })
    }
}


export async function updateNote(req, res) {
    try {
        const { title, content } = req.body
        await Note.findByIdAndUpdate(
            req.params.id,
            { title, content },
            {
                new: true,
            }
        );

        if (!updateNote) return res.status(404).json({ message: "note not found" })

        res.status(200).json({ message: "note updated successfully" })
    } catch (error) {
        console.log('error in put Note controller', error);
        res.status(500).json({ message: "internal server error" })
    }
}

export async function deleteNote(req, res) {
    try {
        await Note.findByIdAndDelete(req.params.id)
        if (!deleteNote) return res.status(404).json({ message: "Note not found" });
        res.status(200).json({ message: "Note deleted successfully" });
    } catch (error) {
        console.log('error in delete Note controller', error);
        res.status(500).json({ message: "internal server error" })
    }
}


