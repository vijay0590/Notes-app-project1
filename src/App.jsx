import { useEffect, useState } from "react"
import NoteForm from "./components/NoteForm"
import ArchiveSection from "./components/ArchiveSection"
import TrashSection from "./components/TrashSection"
import NoteModal from "./components/NoteModal"
import NoteCard from "./components/noteCard"





function App() {
  //STATES SECTION

  const [description, setDescription] = useState("")
  const [search, setSearch] = useState("")
  const [tags, setTags] = useState("")
  const [selectedTag, setSelectedTag] = useState("")
  const [title, setTitle] = useState("");
  const [editId, setEditId] = useState(null)
  const [selectedNote, setSelectedNote] = useState(null)
  const [notes, setNotes] = useState(() => {
    const savedNotes = localStorage.getItem("notes")
    const parsedNotes = savedNotes ? JSON.parse(savedNotes) : []
    return parsedNotes.map((note) => ({
      ...note,
      isPinned: note.isPinned || false,
      isArchived: note.isArchived || false,
      isTrashed: note.isTrashed || false
    }))

  });
  //FILTERED NOTES
  const filteredNotes = notes.filter((note) => {

    const matchesSearch =
      note.title.toLowerCase().includes(search.toLowerCase()) ||
      note.description.toLowerCase().includes(search.toLowerCase())
    const matchesTag =
      selectedTag === "" || (note.tags && note.tags.includes(selectedTag))
    return matchesSearch && matchesTag && !note.isArchived && !note.isTrashed;
  })
  //SORTED NOTES
  const sortedNotes = [...filteredNotes].sort((a, b) => b.isPinned - a.isPinned)
  ///ARCHIVE & TRASH

  const archivedNotes = notes.filter(
    (note) => note.isArchived && !note.isTrashed)

  const trashedNotes = notes.filter(
    (note) => note.isTrashed)
  //Save to local storage
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes))
  }, [notes]);
  //functions
  //toggle pin
  const togglePin = (id) => {
    const updatedNotes = notes.map((note) =>
      note.id === id
        ? { ...note, isPinned: !note.isPinned }
        : note
    )

    setNotes(updatedNotes)
  }

  //toggle arcive
  const toggleArchive = (id) => {
    const updatedNotes = notes.map((note) =>
      note.id === id
        ? { ...note, isArchived: !note.isArchived }
        : note
    )

    setNotes(updatedNotes)

  }
  //Move to trash
  const moveToTrash = (id) => {
    const updatedNotes = notes.map((note) =>
      note.id === id ? {
        ...note,
        isTrashed: true,
        isArchived: false
      }
        : note
    )
    setNotes(updatedNotes)
  }
  //Restore from trash
  const restoreFromTrash = (id) => {
    const updatedNotes = notes.map((note) =>
      note.id === id
        ? { ...note, isTrashed: false }
        : note
    )

    setNotes(updatedNotes)
  }

  //Delete forever
  const deleteForever = (id) => {
    const updatedNotes = notes.filter(
      (note) => note.id !== id
    )

    setNotes(updatedNotes)
  }
  //Hndle edit
  const handleEdit = (note) => {
    setTitle(note.title)
    setDescription(note.description)
    setTags(note.tags?note.tags.join(","):"")
    setEditId(note.id)

  }
  //Handle add note
  const handleAddNote = () => {
    if (title.trim() === "" || description.trim() === "") {
      alert("Enter title & description")
      return
    }

    if (editId !== null) {
      const updatedNotes = notes.map((note) =>
        note.id === editId
          ? { ...note, title, description,tags:tags?tags.split(",").map(tag=>tag.trim()):[] }
          : note
      )
      setNotes(updatedNotes)
      setEditId(null);



    } else {
      const newNote = {
        id: Date.now(),
        title: title,
        description: description,
        tags: tags ? tags.split(",").map(tag => tag.trim()) : [],
        isPinned: false,
        isArchived: false,
        isTrashed: false
      }
      setNotes([...notes, newNote])
    }
    setTitle("")
    setDescription("")
    setTags("")

  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 to-purple-200 flex justify-center p-8">
      <div className="w-full max-w-3xl">
        {/* TITLE*/}
        <h1 className="text-3xl font-bold text-center mb-6" >Notes App</h1>

        {/*NOTE FORM */}
        <NoteForm
          title={title}
          setTitle={setTitle}
          description={description}
          setDescription={setDescription}
          tags={tags}
          setTags={setTags}
          handleAddNote={handleAddNote}
          search={search}
          setSearch={setSearch}
          selectedTag={selectedTag}
          setSelectedTag={setSelectedTag}
          editId={editId}
        />
        {/*NOTE CARD */}

        <div className="flex flex-col gap-4">
          {filteredNotes.length === 0 && (
            <p className="text-center text -gray-500 mt-4" >no notes found</p>
          )}
          {sortedNotes.map((note) => (
            <NoteCard
              key={note.id}
              note={note}
              togglePin={togglePin}
              moveToTrash={moveToTrash}
              handleEdit={handleEdit}
              toggleArchive={toggleArchive}
              setSelectedTag={setSelectedTag}
              openModal={() => setSelectedNote(note)}
            />
          ))}
        </div>
        {/*//ArchiveSection/ */}
        <ArchiveSection
          archivedNotes={archivedNotes}
          toggleArchive={toggleArchive}
        />
        {/*Trash Section */}
        <div className="mt-8 border-t pt-6">
          <TrashSection
            trashedNotes={trashedNotes}
            restoreFromTrash={restoreFromTrash}
            deleteForever={deleteForever}

          />
        </div>


      </div>
      <NoteModal
        note={selectedNote}
        onClose={() => setSelectedNote(null)}
      />
    </div>


  )

}

export default App
