 function ArchiveSection({archivedNotes,toggleArchive}){
    if (archivedNotes.length ===0){
        return <p>no archive notes</p>
    }
 
 return(
    <>
 <h2 className="mt-6 text-lg font-bold">Archived Notes</h2>
 
            
           
             { archivedNotes.map((note) => (
                <div key={note.id} className="border p-3 mt-2">
                  <h3>{note.title}</h3>
                  <p>{note.description}</p>

                  <button onClick={() => toggleArchive(note.id)}>
                    🔄 Unarchive
                  </button>
                </div>
              ))}
              </>
            )
        }
    
        export default ArchiveSection