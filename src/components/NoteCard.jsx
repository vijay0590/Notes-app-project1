function NoteCard({
    note,
    togglePin,
    moveToTrash,
    handleEdit,
    toggleArchive,
    setSelectedTag,
    openModal


}) {
    return (


        <div onClick={openModal} key={note.id} className="bg-white p-5 rounded-2xl shadow-md hover:shadow-xl transition duration-300 border border-gray-100">
            <h2 className="font-semibold text-lg text-gray-800">{note.title}</h2>
            <p className="text-gray-600 mt-2 leading-relaxed">{note.description}</p>
            <button onClick={(e) => { e.stopPropagation(); togglePin(note.id) }}>
                {note.isPinned ? "📌" : "📍"}
            </button>




            <div className="mt-2 flex flex-wrap gap-2">
                {note.tags && note.tags.map((tag, index) => (
                    <span key={index}
                        onClick={() => setSelectedTag(tag)}
                        className="bg-blue-200 text-blue-800 text-xs px-2 py-1 rounded cursor-pointer">
                        #{tag}
                    </span>

                ))}


            </div>

            <button onClick={(e) => { e.stopPropagation(); moveToTrash(note.id) }}
                className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg text-sm">Delete
            </button>
            <button onClick={(e) => { e.stopPropagation(); handleEdit(note) }}
                className="bg-green-500  hover:bg-green-600 text-white px-3 py-1 rounded-lg text-sm">
                Edit
            </button>
            <button className="text-blue-500 text-lg" onClick={(e) => { e.stopPropagation(); toggleArchive(note.id) }}>
                📦
            </button>

        </div>
    )
}

export default NoteCard;
