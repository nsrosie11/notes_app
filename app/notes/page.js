"use client";
import {useEffect, useState, useRef} from "react";

export default function Notespage() {
    const pastel = [ "bg-pink-100","bg-blue-100","bg-yellow-100","bg-rose-100","bg-emerald-100",];
    const [notes, setNotes] = useState([]);
    const [query, setQuery] = useState("");
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingIndex, setEditingIndex] = useState(null);
    const [noteText, setNoteText] = useState("");
    const [noteTitle, setNoteTitle] = useState("");
    const [noteColor, setNoteColor] = useState("");
    const modalRef=useRef(null);

    useEffect(() => {
        const saved=JSON.parse(localStorage.getItem("notes"))||[];
        setNotes(saved);
    ;
}, []);

    useEffect(() => {
        localStorage.setItem("notes", JSON.stringify(notes));
    }, [notes]);

    useEffect(() => {
        function handleClick(e) {
            if(isModalOpen && modalRef.current && !modalRef.current.contains(e.target)) {
                setIsModalOpen(false);
                resetModal();
            }
        }
        window.addEventListener("mousedown", handleClick);
        return () => window.removeEventListener("mousedown", handleClick); }, [isModalOpen]);

        const resetModal=()=>{
            setEditingIndex(null);
            setNoteText("");
            setNoteTitle("");
            setNoteColor(pastel[Math.floor(Math.random() * pastel.length)]);
        };

        const openAddModal=()=>{
            resetModal();
            setIsModalOpen(true);
        };

        const openEditModal=(i)=>{
            const n=notes[i];
            setEditingIndex(i);
            setNoteText(n.text);
            setNoteTitle(n.title || "");
            setNoteColor(n.color || pastel[0]);
            setIsModalOpen(true);
        };

        const saveNote=(e)=>{
            e.preventDefault();
            if (!noteText.trim() && !noteTitle.trim()) return;
            const now=new Date();
            const item={
                title:noteTitle.trim(),
                text:noteText.trim(),
                date:now.toLocaleDateString(),
                time:now.toLocaleTimeString(),
                color:noteColor,
            };

            if(editingIndex !==null) {
                const updated=[...notes];
                updated[editingIndex]={...updated[editingIndex], ...item};
                setNotes(updated);
            } else {
                setNotes([...notes, item]);
            }

            setIsModalOpen(false);
            resetModal();
        };

        const deleteNote=(i)=>{
            if(!confirm ("delete this note?"))return;
            setNotes(notes.filter((_,idx)=>idx!==i));
        };

        const logout=()=>{
            window.location.href="/login";
        };

        const filtered=notes.filter(
            (n)=>
                n.title.toLowerCase().includes(query.toLowerCase()) ||
                n.text.toLowerCase().includes(query.toLowerCase())
        );

        const snippet=(s)=>(s.length>120?s.slice(0,120)+"...":s);

        return(
            <div className="min-h-screen bg-gray-50">
                <header className="w-full bg-white border-b shadow-sm">
                    <div className="max-w-6xl mx-auto px-4 py-2 flex items-center justify-between gap-4">
                        <div className="flex items-center gap-6">
                            <h1 className="text-2xl font-extrabold tracking-tight text-pink-600">MY Notes</h1>

                            <div className="relative">
                                <input
                                    value={query}
                                    onChange={(e)=>setQuery(e.target.value)}
                                    placeholder="search"
                                    className="w-72 px-3 py-2 rounded-lg border border-gray-200 bg-gray-50 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-200"/>
                                    <svg
                                        className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2"
                                        xmlns="http://www.w3.org/2000/svg"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor">
                                        <path
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 103.75 3.75a7.5 7.5 0 0012.9 12.9z"/>
                                        </svg>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4">
                                <div className="text-sm text-gray-700">Nasya Duanta</div>
                                <div className="w-8 h-8 rounded-full bg-pink-200 flex items-center justify-center text-pink-700 font-semibold"> N</div>

                                <button 
                                    onClick={logout}
                                    className="px-3 py-2 bg-pink-400 text-white rounded-lg hover:bg-pink-500 transition">Logout</button>
                                </div>
                         </div>
                </header>

                <main className="max-w-6xl mx-auto px-4 py-8">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xl font-semibold text-gray-800">Notes</h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        <div 
                            onClick={openAddModal}
                            className="p-6 rounded-xl border-2 border-dashed border-gray-300 bg-white flex items-center justify-center cursor-pointer hover:shadow-md transition">
                            <div className="text-center text-gray-500">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    strokeWidth="1.5"
                                    stroke="#f472b6"
                                    className="w-10 h-10 mx-auto">
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                                        </svg>      
                                        <div className="mt-2 text-sm text-pink-600">New Note</div>              
                            </div>
                            </div>

                            {filtered.length===0&&notes.length === 0&&(
                                <div className="col-span-full text-center py-10 text-gray-500 bg-white rounded-xl border border-gray-100">
                                    No notes yet — click “New Note” to add one.
                                </div>
                            )}

                            {filtered.length===0&&notes.length > 0 && (
                                <div className="col-span-full text-center py-10 text-gray-500 bg-white rounded-xl border border-gray-100">
                                     No results for “{query}”
                                </div>
                            )}

                            {filtered.map((note, i)=>(
                                <article
                                    key={i}
                                    className={`${note.color} p-6 rounded-xl border border-pink-100 shadow-sm relative`}>
                                    <div className="flex justify-between items-start gap-4">
                                        <div>
                                            <h3 className="font-semibold text-gray-800">{note.title || "Untitled"}</h3>
                                            <p className="text-sm text-gray-700 mt-2">{snippet(note.text || "")}</p>
                                        </div>

                                        <div className="flex flex-col items-end gap-2">
                                            <button
                                                onClick={()=>openEditModal(i)}
                                                className="text-xs text-gray-700 bg-white/60 px-2 py-1 rounded hover:bg-white">edit</button>
                                            
                                            <button
                                                onClick={()=>deleteNote(i)}
                                                className="text-xs text-red-500 bg-white/60 px-2 py-1 rounded hover:bg-white">delete</button>
                                            </div>
                                        </div>

                                        <div className="mt-4 text-xs text-gray-600">{note.date} • {note.time}
                                    </div>
                                </article>
                            ))}
                        </div>
                    </main>
                    
                    {isModalOpen && (
                        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4">
                            <div
                                ref={modalRef}
                                className="w-full max-w-2xl bg-pink-50/80 backdrop-blur-xl border border-white/50 rounded-2xl p-6 shadow-xl">
                                    <div className="flex items-center justify-between mb-4">
                                        <h3 className="text-lg font-semibold text-pink-700">
                                        {editingIndex !== null ? "Edit Note" : "New Note"}</h3>

                            <button
                                onClick={() => {
                                setIsModalOpen(false);
                                resetModal();
                                }}
                                className="px-3 py-1 rounded bg-pink-700 hover:bg-pink-900">Close</button>
                            </div>

                        <form onSubmit={saveNote} className="space-y-4">
                            <input
                                value={noteTitle}
                                onChange={(e) => setNoteTitle(e.target.value)}
                                placeholder="Title (optional)"
                                className="w-full px-4 py-2 rounded-lg border border-pink-200 bg-white/60 text-black placeholder-pink-300 focus:ring-2 focus:ring-pink-300 focus:outline-none"/>

                            <textarea
                                value={noteText}
                                onChange={(e)=>setNoteText(e.target.value)}
                                placeholder="write your note..."
                                rows={6}
                                className="w-full px-4 py-3 rounded-lg border border-pink-200 bg-white/60 text-black placeholder-pink-300 resize-none focus:ring-2 focus:ring-pink-300 focus:outline-none"/>

                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                
                                <button
                                    type="button"
                                    onClick={() => {
                                    setIsModalOpen(false);
                                    resetModal();
                                     }}
                                    className="px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-800">Cancel</button>

                                <button
                                    type="submit"
                                    className="px-4 py-2 rounded-lg bg-pink-400 text-white hover:bg-pink-500">{editingIndex !== null ? "Update" : "Add Note"}</button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
                )}
         </div>
     );
    }
                               