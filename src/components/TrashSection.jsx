 function TrashSection({
    trashedNotes,
    restoreFromTrash,
    deleteForever
 })
 {
    if(trashedNotes.length === 0) return null 
    return(
    <>
      <h2 className="text-xl font-bold mb-4">Trash</h2>

      {trashedNotes.map((note) => (
        <div key={note.id} className="bg-red-100 p-3 rounded mb-3">
          <h3>{note.title}</h3>
          <p>{note.description}</p>

          <button onClick={() => restoreFromTrash(note.id)}>
            ♻ Restore
          </button>

          <button onClick={() => deleteForever(note.id)} className="ml-3 text-red-600">
            ❌ Delete Permanently
          </button>
        </div>
      ))}
    </>
    )
  }
    export default TrashSection