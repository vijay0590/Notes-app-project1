 function NoteForm({
    title,
    setTitle,
    description,
    setDescription,
    tags,
    setTags,
   handleAddNote,
   search,
   setSearch,
   selectedTag,
   setSelectedTag,
   editId
   
 }){
    return(
 <div className="bg-white p-5 rounded-xl shadow-md">
          <input
            type="text"
            placeholder="Enter title"
            className="w-full border p-2 rounded mb-4"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          ></input>
          <textarea
            placeholder="Description"
            rows="3"
            className="w-full border p-2 rounded mb-4"
            value={description}
            onChange={(e) => setDescription(e.target.value)}>
          </textarea>
          <input type="text"
            placeholder="Enter tags like work,study.."
            value={tags}
            onChange={(e) => setTags(e.target.value)}
            className="w-full border p-2 rounded mb-3"
          ></input>

          <button onClick={handleAddNote}
            className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg"
          >
            {editId ? "Update note" : "Add note"}

          </button>

          <input type="text"
            placeholder="search notes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border p-2 rounded mt-6"></input>
          {selectedTag && (<div className="mb-4">
            <button
              onClick={() => setSelectedTag("")}
              className="bg-gray-300 px-3 py-1 rounded">Clear filter
            </button>
            </div>
          )}
          </div>
          )}
          export default NoteForm