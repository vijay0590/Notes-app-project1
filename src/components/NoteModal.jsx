function NoteModal({note,onClose}){
    if (!note) return null;
    return(
        <div className="fixed inset -0 bg-black bg -opacity-40 justify-center items-center">
            <div className="bg-white p-6 rounded-xl w-full max-w-md shadow-lg">
                <h2 className="text-xl font-bold mb-4">{note.title}</h2>
                <p className="text-gray-700 mb-4">{note.description}</p>
                <button
                   onClick={onClose}
                   className="bg-blue-500 text-white px-4 py- rounded">
                    close
                   </button>
                </div> 
        
        </div>
    )
}
export default NoteModal