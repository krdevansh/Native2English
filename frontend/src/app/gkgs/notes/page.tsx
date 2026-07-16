'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import ProtectedRoute from '@/components/ProtectedRoute';
import GlassCard from '@/components/GlassCard';
import AnimatedButton from '@/components/AnimatedButton';
import LoadingScreen from '@/components/LoadingScreen';
import ErrorState from '@/components/ErrorState';
import api from '@/lib/api';
import {
  HiPlus, HiSave, HiTrash, HiDownload,
  HiPencilAlt, HiTag, HiChevronLeft
} from 'react-icons/hi';

export default function GKGSPageNotes() {
  const [notes, setNotes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Active edit state
  const [activeNote, setActiveNote] = useState<any>(null);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [tagInput, setTagInput] = useState('');
  const [tags, setTags] = useState<string[]>([]);

  useEffect(() => {
    loadNotes();
  }, []);

  const loadNotes = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get('/gkgs/notes');
      setNotes(res.data);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to fetch saved notes.');
    } finally {
      setLoading(false);
    }
  };

  const handleEditNote = (note: any) => {
    setActiveNote(note);
    setTitle(note.title);
    setContent(note.content);
    setTags(note.tags || []);
    setTagInput('');
  };

  const handleCreateNew = () => {
    setActiveNote({ _id: null });
    setTitle('New Study Note');
    setContent('');
    setTags([]);
    setTagInput('');
  };

  const handleSave = async () => {
    if (!title.trim()) {
      toast.error('Title is required!');
      return;
    }

    try {
      const res = await api.post('/gkgs/notes', {
        id: activeNote?._id,
        title,
        content,
        tags
      });
      toast.success('Note saved successfully!');
      setActiveNote(null);
      loadNotes();
    } catch {
      toast.error('Failed to save note.');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this note?')) return;
    try {
      await api.delete(`/gkgs/notes/${id}`);
      toast.success('Note deleted.');
      setActiveNote(null);
      loadNotes();
    } catch {
      toast.error('Failed to delete note.');
    }
  };

  const handleAddTag = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tagInput.trim()) return;
    if (!tags.includes(tagInput.trim())) {
      setTags([...tags, tagInput.trim()]);
    }
    setTagInput('');
  };

  const handleRemoveTag = (t: string) => {
    setTags(tags.filter(tag => tag !== t));
  };

  const exportAsTxt = (note: any) => {
    const textContent = `Title: ${note.title}\nTags: ${note.tags?.join(', ') || ''}\nLast Updated: ${new Date(note.updatedAt).toLocaleDateString()}\n\nContent:\n${note.content}`;
    const blob = new Blob([textContent], { type: 'text/plain;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `${note.title.replace(/\s+/g, '_')}_notes.txt`;
    link.click();
    toast.success('Notes exported as text file!');
  };

  if (loading && notes.length === 0) return <LoadingScreen message="Accessing revision workspace..." />;

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-orange-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-12 px-4">
        <div className="max-w-5xl mx-auto">
          
          <AnimatePresence mode="wait">
            {!activeNote ? (
              <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                
                {/* List Header */}
                <div className="flex justify-between items-center mb-8">
                  <div>
                    <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white">
                      📖 Revision Notes Workspace
                    </h1>
                    <p className="text-gray-500 dark:text-gray-400 text-xs mt-1">
                      Organize your GK/GS study topics, highlight facts, and download summaries.
                    </p>
                  </div>
                  <AnimatedButton onClick={handleCreateNew} variant="primary" className="text-xs">
                    <HiPlus className="w-4 h-4 mr-1" /> New Note
                  </AnimatedButton>
                </div>

                {error && <ErrorState message={error} onRetry={loadNotes} />}

                {/* Notes Grid */}
                <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {notes.map((note) => (
                    <GlassCard key={note._id} className="p-5 flex flex-col justify-between h-48 border border-gray-200/40 hover:shadow-lg transition-all">
                      <div>
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="font-bold text-gray-900 dark:text-white text-sm line-clamp-1 leading-snug">{note.title}</h3>
                          <span className="text-[9px] text-gray-400 font-medium shrink-0">{new Date(note.updatedAt).toLocaleDateString()}</span>
                        </div>
                        <p className="text-xs text-gray-400 dark:text-gray-400 line-clamp-3 leading-relaxed mb-3">
                          {note.content || 'Empty note content. Add details...'}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-3 border-t border-gray-100 dark:border-gray-800">
                        <div className="flex gap-1 overflow-hidden max-w-[60%]">
                          {note.tags?.slice(0, 2).map((t: string) => (
                            <span key={t} className="px-2 py-0.5 bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 rounded text-[9px] font-bold truncate">
                              #{t}
                            </span>
                          ))}
                        </div>
                        <div className="flex gap-2 shrink-0">
                          <button onClick={() => exportAsTxt(note)} className="p-1.5 text-gray-400 hover:text-blue-500 rounded-lg" title="Export as text">
                            <HiDownload className="w-4 h-4" />
                          </button>
                          <button onClick={() => handleEditNote(note)} className="p-1.5 text-purple-600 hover:bg-purple-50 dark:hover:bg-purple-900/20 rounded-lg">
                            <HiPencilAlt className="w-4 h-4" />
                          </button>
                          <button onClick={() => handleDelete(note._id)} className="p-1.5 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg">
                            <HiTrash className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </GlassCard>
                  ))}
                </div>

                {notes.length === 0 && !loading && (
                  <div className="text-center py-20 bg-white/40 rounded-3xl">
                    <p className="text-gray-400 text-sm">No notes created yet. Click "New Note" to start writing!</p>
                  </div>
                )}

              </motion.div>
            ) : (
              <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="space-y-6">
                
                {/* Editor Header */}
                <div className="flex justify-between items-center">
                  <button
                    onClick={() => setActiveNote(null)}
                    className="px-3 py-1.5 bg-white border border-gray-200/50 rounded-xl text-xs font-bold text-gray-600 dark:text-gray-300 inline-flex items-center gap-1 hover:bg-purple-50"
                  >
                    <HiChevronLeft className="w-4 h-4" /> Cancel
                  </button>
                  <AnimatedButton onClick={handleSave} variant="primary" className="text-xs">
                    <HiSave className="w-4 h-4 mr-1" /> Save Note
                  </AnimatedButton>
                </div>

                {/* Editor Card */}
                <GlassCard className="p-6 space-y-4">
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-gray-400 mb-1.5">Note Title</label>
                    <input
                      type="text"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      className="w-full p-3.5 bg-white dark:bg-gray-800 text-sm rounded-xl border border-gray-200/50 focus:outline-none focus:border-purple-500 font-bold"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase font-bold text-gray-400 mb-1.5">Tags (अध्याय या विषय टैग)</label>
                    <form onSubmit={handleAddTag} className="flex gap-2">
                      <input
                        type="text"
                        value={tagInput}
                        onChange={(e) => setTagInput(e.target.value)}
                        placeholder="history, polity, etc."
                        className="flex-1 p-2.5 bg-white dark:bg-gray-800 text-xs rounded-xl border border-gray-200/50 focus:outline-none focus:border-purple-500"
                      />
                      <button type="submit" className="px-4 py-2.5 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-xs font-bold shadow-md shadow-purple-600/10">
                        Add Tag
                      </button>
                    </form>
                    
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {tags.map((t) => (
                        <span key={t} className="px-2.5 py-1 bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 rounded-full text-[10px] font-bold inline-flex items-center gap-1">
                          #{t}
                          <button type="button" onClick={() => handleRemoveTag(t)} className="hover:text-red-500 font-bold">×</button>
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase font-bold text-gray-400 mb-1.5">Note Content (नोट का विवरण)</label>
                    <textarea
                      value={content}
                      onChange={(e) => setContent(e.target.value)}
                      placeholder="Write key facts, summaries, or questions here..."
                      rows={12}
                      className="w-full p-4 bg-white dark:bg-gray-800 text-xs rounded-2xl border border-gray-200/50 focus:outline-none focus:border-purple-500 leading-relaxed font-mono"
                    />
                  </div>
                </GlassCard>

              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </div>
    </ProtectedRoute>
  );
}
